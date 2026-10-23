'use client';
// components/admin/CaseEditor.tsx — paperwork: who follows it and where it stands
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { legalLabel, statusLabel } from '@/lib/labels';
import { formatDate } from '@/lib/utils';
import { SelectInput, StatusPill, TextInput } from '@/components/app/ui';

export type AdminCase = {
  id: string;
  case_type: string;
  status: string;
  assigned_notary: string | null;
  description: string | null;
  created_at: string;
  client: { full_name: string; email: string } | null;
  properties: { title: string } | null;
};

const STATUSES = ['open', 'in_progress', 'completed'].map((s) => ({ value: s, label: statusLabel(s) }));

export function CaseEditor({ c }: { c: AdminCase }) {
  const router = useRouter();
  const [status, setStatus] = useState(c.status);
  const [notary, setNotary] = useState(c.assigned_notary ?? '');
  const [busy, setBusy] = useState(false);
  const dirty = status !== c.status || notary !== (c.assigned_notary ?? '');

  async function save() {
    setBusy(true);
    const { error } = await createClient().from('legal_cases').update({ status, assigned_notary: notary.trim() || null }).eq('id', c.id);
    setBusy(false);
    if (error) window.alert('Échec, réessayez.');
    else router.refresh();
  }

  return (
    <li className="grid gap-4 rounded-2xl bg-zinc-950/60 p-4 ring-1 ring-white/[0.05] sm:p-5 lg:grid-cols-[1fr_auto] lg:items-center">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[15px] font-medium text-paper">{legalLabel(c.case_type)}</p>
          <StatusPill status={c.status} />
        </div>
        <p className="mt-1 text-sm text-white/70">
          {c.client?.full_name ?? 'Client'} · ouvert le {formatDate(c.created_at)}
          {c.properties?.title ? ` · ${c.properties.title}` : ''}
        </p>
        {c.description && <p className="mt-2 text-sm text-white/55">« {c.description} »</p>}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <TextInput value={notary} onChange={(e) => setNotary(e.target.value)} placeholder="Notaire / avocat" className="!w-48 !py-2.5" aria-label="Suivi par" />
        <SelectInput value={status} onChange={(e) => setStatus(e.target.value)} options={STATUSES} className="!w-36 !py-2.5" aria-label="Statut" />
        <button type="button" onClick={save} disabled={!dirty || busy} className="btn-primary !px-4 !py-2.5 disabled:opacity-40">
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          Enregistrer
        </button>
      </div>
    </li>
  );
}
