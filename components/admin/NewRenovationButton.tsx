'use client';
// components/admin/NewRenovationButton.tsx — open a site once the client accepted the quote
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Loader2, Plus } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { Field, Notice, SelectInput, Sheet, TextInput } from '@/components/app/ui';

export function NewRenovationButton({ properties }: { properties: { id: string; label: string }[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ property_id: properties[0]?.id ?? '', title: '', total_budget_eur: '', start_date: '', estimated_completion: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const supabase = createClient();
    const { error } = await supabase.from('renovations').insert({
      property_id: form.property_id,
      title: form.title.trim(),
      total_budget_eur: Number(form.total_budget_eur || 0),
      start_date: form.start_date || null,
      estimated_completion: form.estimated_completion || null,
    });
    if (!error) await supabase.from('properties').update({ status: 'renovating' }).eq('id', form.property_id);
    setBusy(false);
    if (error) return setError("Le chantier n'a pas pu être créé.");
    setOpen(false);
    setForm({ ...form, title: '', total_budget_eur: '', start_date: '', estimated_completion: '' });
    router.refresh();
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} disabled={properties.length === 0} className="btn-primary btn-lg disabled:opacity-50">
        <Plus className="h-5 w-5" /> Nouveau chantier
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} title="Nouveau chantier">
        <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field label="Bien">
              <SelectInput value={form.property_id} onChange={(e) => setForm({ ...form, property_id: e.target.value })} options={properties.map((p) => ({ value: p.id, label: p.label }))} />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Nom du chantier">
              <TextInput value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Ex. : Rénovation complète du RDC" required />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Budget total (€)">
              <TextInput type="number" min={0} value={form.total_budget_eur} onChange={(e) => setForm({ ...form, total_budget_eur: e.target.value })} required />
            </Field>
          </div>
          <Field label="Début">
            <TextInput type="date" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} />
          </Field>
          <Field label="Fin prévue">
            <TextInput type="date" value={form.estimated_completion} onChange={(e) => setForm({ ...form, estimated_completion: e.target.value })} />
          </Field>
          {error && (
            <div className="sm:col-span-2">
              <Notice tone="error">{error}</Notice>
            </div>
          )}
          <button type="submit" disabled={busy} className="btn-primary btn-lg w-full disabled:opacity-60 sm:col-span-2">
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            Créer le chantier
          </button>
        </form>
      </Sheet>
    </>
  );
}
