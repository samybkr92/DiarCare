'use client';
// components/admin/MeetingEditor.tsx — add the video link and close the call
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Loader2, Mail, Phone } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { statusLabel } from '@/lib/labels';
import { formatDatetime } from '@/lib/utils';
import { SelectInput, StatusPill, TextInput } from '@/components/app/ui';

export type AdminMeeting = {
  id: string;
  title: string;
  scheduled_at: string;
  duration_minutes: number;
  meeting_url: string | null;
  status: string;
  notes: string | null;
  client: { full_name: string; email: string; phone: string | null } | null;
};

const STATUSES = ['scheduled', 'completed', 'cancelled'].map((s) => ({ value: s, label: statusLabel(s) }));

export function MeetingEditor({ m }: { m: AdminMeeting }) {
  const router = useRouter();
  const [url, setUrl] = useState(m.meeting_url ?? '');
  const [status, setStatus] = useState(m.status);
  const [busy, setBusy] = useState(false);
  const dirty = url !== (m.meeting_url ?? '') || status !== m.status;

  async function save() {
    setBusy(true);
    const { error } = await createClient().from('meetings').update({ meeting_url: url.trim() || null, status }).eq('id', m.id);
    setBusy(false);
    if (error) window.alert('Échec, réessayez.');
    else router.refresh();
  }

  return (
    <li className="grid gap-4 rounded-2xl bg-zinc-950/60 p-4 ring-1 ring-white/[0.05] sm:p-5 xl:grid-cols-[1fr_auto] xl:items-center">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[15px] font-medium text-paper">{m.client?.full_name ?? 'Client'}</p>
          <StatusPill status={m.status} />
        </div>
        <p className="mt-1 text-sm text-white/65">
          {formatDatetime(m.scheduled_at)} (Paris) · {m.duration_minutes} min · {m.title}
        </p>
        <div className="mt-1.5 flex flex-wrap gap-x-4 text-[13px] text-white/50">
          {m.client?.email && (
            <a href={`mailto:${m.client.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Mail className="h-3.5 w-3.5" /> {m.client.email}
            </a>
          )}
          {m.client?.phone && (
            <a href={`tel:${m.client.phone}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone className="h-3.5 w-3.5" /> {m.client.phone}
            </a>
          )}
        </div>
        {m.notes && <p className="mt-2 text-sm text-white/55">« {m.notes} »</p>}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <TextInput
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Lien Zoom / Meet"
          className="!w-64 !py-2.5"
          aria-label="Lien de l’appel"
        />
        <SelectInput value={status} onChange={(e) => setStatus(e.target.value)} options={STATUSES} className="!w-36 !py-2.5" aria-label="Statut" />
        <button type="button" onClick={save} disabled={!dirty || busy} className="btn-primary !px-4 !py-2.5 disabled:opacity-40">
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          Enregistrer
        </button>
      </div>
    </li>
  );
}
