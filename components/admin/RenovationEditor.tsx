'use client';
// components/admin/RenovationEditor.tsx — move a site forward and post its photos
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { ImagePlus, Loader2, Trash2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { RENOVATION_PHASES, statusLabel, wilayaLabel } from '@/lib/labels';
import { formatDate } from '@/lib/utils';
import { Field, Notice, SelectInput, StatusPill, TextInput } from '@/components/app/ui';
import { PhaseSteps } from '@/components/app/PhaseSteps';

export type AdminRenovation = {
  id: string;
  title: string;
  current_phase: string;
  total_budget_eur: number;
  spent_eur: number;
  escrow_status: string;
  progress_percent: number;
  properties: { title: string; wilaya: string; owner: { full_name: string } | null } | null;
  renovation_updates: { id: string; media_url: string; media_type: string; created_at: string }[];
};

const ESCROW = [
  { value: 'locked', label: 'Fonds bloqués' },
  { value: 'pending_approval', label: 'Étape à valider par le client' },
  { value: 'released', label: statusLabel('released') },
];

const BUCKET = 'renovation-media';

export function RenovationEditor({ r }: { r: AdminRenovation }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({
    current_phase: r.current_phase,
    progress_percent: String(r.progress_percent),
    spent_eur: String(Number(r.spent_eur)),
    escrow_status: r.escrow_status,
  });
  const [notes, setNotes] = useState('');
  const [manager, setManager] = useState('');
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState<{ tone: 'success' | 'error'; text: string } | null>(null);

  async function save() {
    setBusy(true);
    setMsg(null);
    const progress = Math.max(0, Math.min(100, Number(form.progress_percent || 0)));
    const { error } = await createClient()
      .from('renovations')
      .update({ current_phase: form.current_phase, progress_percent: progress, spent_eur: Number(form.spent_eur || 0), escrow_status: form.escrow_status })
      .eq('id', r.id);
    setBusy(false);
    setMsg(error ? { tone: 'error', text: "L'enregistrement a échoué." } : { tone: 'success', text: 'Chantier mis à jour.' });
    if (!error) router.refresh();
  }

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true);
    setMsg(null);
    const supabase = createClient();
    let failed = 0;
    for (const file of Array.from(files)) {
      const safe = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-');
      const path = `${r.id}/${Date.now()}-${safe}`;
      const { error: upErr } = await supabase.storage.from(BUCKET).upload(path, file, { contentType: file.type, upsert: false });
      if (upErr) {
        failed++;
        continue;
      }
      const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
      const { error } = await supabase.from('renovation_updates').insert({
        renovation_id: r.id,
        media_url: data.publicUrl,
        media_type: file.type.startsWith('video') ? 'video' : 'image',
        notes: notes.trim() || null,
        field_manager_name: manager.trim() || null,
      });
      if (error) failed++;
    }
    setUploading(false);
    if (fileRef.current) fileRef.current.value = '';
    setMsg(failed ? { tone: 'error', text: `${failed} fichier(s) n’ont pas pu être envoyés.` } : { tone: 'success', text: 'Photos publiées : le client les voit déjà.' });
    router.refresh();
  }

  async function removePhoto(id: string, url: string) {
    if (!window.confirm('Supprimer cette photo ?')) return;
    const supabase = createClient();
    const marker = `/${BUCKET}/`;
    const path = url.includes(marker) ? decodeURIComponent(url.split(marker)[1]) : null;
    if (path) await supabase.storage.from(BUCKET).remove([path]);
    await supabase.from('renovation_updates').delete().eq('id', id);
    router.refresh();
  }

  const photos = [...r.renovation_updates].sort((a, b) => b.created_at.localeCompare(a.created_at));

  return (
    <article className="grid gap-6 rounded-3xl bg-zinc-900 p-5 ring-1 ring-white/[0.06] sm:p-6 xl:grid-cols-2">
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-wide text-lg text-paper">{r.title}</h2>
            <p className="mt-1 text-sm text-white/55">
              {r.properties?.title} · {r.properties ? wilayaLabel(r.properties.wilaya) : ''} · {r.properties?.owner?.full_name ?? 'Client'}
            </p>
          </div>
          <StatusPill status={r.escrow_status} />
        </div>
        <PhaseSteps phase={r.current_phase} done={r.progress_percent >= 100} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Étape">
            <SelectInput value={form.current_phase} onChange={(e) => setForm({ ...form, current_phase: e.target.value })} options={RENOVATION_PHASES} />
          </Field>
          <Field label="Avancement (%)">
            <TextInput type="number" min={0} max={100} value={form.progress_percent} onChange={(e) => setForm({ ...form, progress_percent: e.target.value })} />
          </Field>
          <Field label={`Déjà payé (€) sur ${Number(r.total_budget_eur).toLocaleString('fr-FR')} €`}>
            <TextInput type="number" min={0} value={form.spent_eur} onChange={(e) => setForm({ ...form, spent_eur: e.target.value })} />
          </Field>
          <Field label="Paiement de l’étape">
            <SelectInput value={form.escrow_status} onChange={(e) => setForm({ ...form, escrow_status: e.target.value })} options={ESCROW} />
          </Field>
        </div>
        <button type="button" onClick={save} disabled={busy} className="btn-primary self-start !px-6 disabled:opacity-60">
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          Enregistrer le chantier
        </button>
        {msg && <Notice tone={msg.tone}>{msg.text}</Notice>}
      </div>

      <div className="flex flex-col gap-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <TextInput value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Commentaire (ex. : carrelage posé)" aria-label="Commentaire" />
          <TextInput value={manager} onChange={(e) => setManager(e.target.value)} placeholder="Chef de chantier" aria-label="Chef de chantier" />
        </div>
        <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 px-4 py-6 text-center transition-colors hover:border-accent-500/60 hover:bg-accent-500/5">
          {uploading ? <Loader2 className="h-6 w-6 animate-spin text-accent-300" /> : <ImagePlus className="h-6 w-6 text-accent-300" />}
          <span className="text-[15px] text-paper">{uploading ? 'Envoi en cours…' : 'Ajouter des photos ou vidéos'}</span>
          <span className="text-xs text-white/45">Le client les voit immédiatement dans « Travaux ».</span>
          <input ref={fileRef} type="file" accept="image/*,video/*" multiple className="sr-only" disabled={uploading} onChange={(e) => upload(e.target.files)} />
        </label>
        {photos.length > 0 ? (
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {photos.slice(0, 8).map((u) => (
              <li key={u.id} className="group relative aspect-square overflow-hidden rounded-xl bg-zinc-950">
                {u.media_type === 'video' ? (
                  <video src={u.media_url} className="h-full w-full object-cover" muted preload="metadata" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={u.media_url} alt="" className="h-full w-full object-cover" loading="lazy" />
                )}
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-1.5 text-[10px] text-white/80">{formatDate(u.created_at)}</span>
                <button
                  type="button"
                  onClick={() => removePhoto(u.id, u.media_url)}
                  aria-label="Supprimer la photo"
                  className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/70 text-white/80 opacity-100 transition-opacity hover:text-red-300 sm:opacity-0 sm:group-hover:opacity-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-white/45">Aucune photo publiée pour ce chantier.</p>
        )}
      </div>
    </article>
  );
}
