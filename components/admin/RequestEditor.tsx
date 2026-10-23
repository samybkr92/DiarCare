'use client';
// components/admin/RequestEditor.tsx — the team sets the price and moves a request along
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Building2, CalendarDays, Loader2, Mail, Phone } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { categoryLabel, statusLabel, wilayaLabel } from '@/lib/labels';
import { formatDate } from '@/lib/utils';
import { SelectInput, StatusPill, TextInput } from '@/components/app/ui';

export type AdminRequest = {
  id: string;
  service_category: string;
  scheduled_date: string;
  status: string;
  cost_eur: number | null;
  notes: string | null;
  created_at: string;
  client: { full_name: string; email: string; phone: string | null } | null;
  properties: { title: string; wilaya: string; address: string } | null;
};

const STATUSES = ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'].map((s) => ({ value: s, label: statusLabel(s) }));

export function RequestEditor({ r }: { r: AdminRequest }) {
  const router = useRouter();
  const [status, setStatus] = useState(r.status);
  const [cost, setCost] = useState(String(Number(r.cost_eur ?? 0) || ''));
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const dirty = status !== r.status || Number(cost || 0) !== Number(r.cost_eur ?? 0);

  async function save() {
    setBusy(true);
    setError('');
    const { error } = await createClient()
      .from('service_bookings')
      .update({ status, cost_eur: Number(cost || 0) })
      .eq('id', r.id);
    setBusy(false);
    if (error) setError('Échec, réessayez.');
    else {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
      router.refresh();
    }
  }

  return (
    <li className="grid gap-4 rounded-2xl bg-zinc-950/60 p-4 ring-1 ring-white/[0.05] sm:p-5 lg:grid-cols-[1fr_auto] lg:items-center">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[15px] font-medium text-paper">{categoryLabel(r.service_category)}</p>
          <StatusPill status={r.status} />
        </div>
        <p className="mt-1 text-sm text-white/70">{r.client?.full_name ?? 'Client'}</p>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-white/50">
          {r.properties && (
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5" /> {r.properties.title} · {wilayaLabel(r.properties.wilaya)}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" /> Souhaité le {formatDate(r.scheduled_date)}
          </span>
          {r.client?.email && (
            <a href={`mailto:${r.client.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Mail className="h-3.5 w-3.5" /> {r.client.email}
            </a>
          )}
          {r.client?.phone && (
            <a href={`tel:${r.client.phone}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone className="h-3.5 w-3.5" /> {r.client.phone}
            </a>
          )}
        </div>
        {r.notes && <p className="mt-2 text-sm text-white/60">« {r.notes} »</p>}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative w-28">
          <TextInput type="number" min={0} inputMode="decimal" value={cost} onChange={(e) => setCost(e.target.value)} placeholder="Prix" className="!py-2.5 pr-8" aria-label="Prix en euros" />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-white/40">€</span>
        </div>
        <SelectInput value={status} onChange={(e) => setStatus(e.target.value)} options={STATUSES} className="!w-40 !py-2.5" aria-label="Statut" />
        <button type="button" onClick={save} disabled={!dirty || busy} className="btn-primary !px-4 !py-2.5 disabled:opacity-40">
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          {saved ? 'Enregistré' : 'Enregistrer'}
        </button>
        {error && <span className="text-xs text-red-200">{error}</span>}
      </div>
    </li>
  );
}
