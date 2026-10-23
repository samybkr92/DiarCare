// app/admin/dispatch/page.tsx — Demandes: price, confirm and follow every request
import Link from 'next/link';
import { FileText, Inbox } from 'lucide-react';
import { getSession } from '@/lib/session';
import { CASE_COLUMNS, REQUEST_COLUMNS } from '@/lib/adminQueries';
import { cn } from '@/lib/utils';
import { EmptyState, PageHeader, Panel } from '@/components/app/ui';
import { RequestEditor, type AdminRequest } from '@/components/admin/RequestEditor';
import { CaseEditor, type AdminCase } from '@/components/admin/CaseEditor';

const TABS = [
  { key: 'pending', label: 'À traiter' },
  { key: 'confirmed', label: 'Confirmées' },
  { key: 'in_progress', label: 'En cours' },
  { key: 'completed', label: 'Terminées' },
  { key: 'all', label: 'Toutes' },
];

export default async function RequestsPage({ searchParams }: { searchParams: { statut?: string } }) {
  const { supabase } = await getSession();
  const tab = TABS.some((t) => t.key === searchParams.statut) ? searchParams.statut! : 'pending';

  let query = supabase.from('service_bookings').select(REQUEST_COLUMNS).order('created_at', { ascending: tab === 'pending' });
  if (tab !== 'all') query = query.eq('status', tab);

  const [{ data }, { data: counts }, { data: caseData }] = await Promise.all([
    query.limit(100),
    supabase.from('service_bookings').select('status'),
    supabase.from('legal_cases').select(CASE_COLUMNS).neq('status', 'completed').order('created_at'),
  ]);
  const rows = (data ?? []) as unknown as AdminRequest[];
  const cases = (caseData ?? []) as unknown as AdminCase[];
  const count = (k: string) => (k === 'all' ? counts?.length ?? 0 : (counts ?? []).filter((c) => c.status === k).length);

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader title="Demandes" subtitle="Donnez un prix, confirmez la date, puis suivez chaque intervention jusqu’au bout." />

      <nav aria-label="Filtrer" className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {TABS.map((t) => (
          <Link
            key={t.key}
            href={t.key === 'pending' ? '/admin/dispatch' : `/admin/dispatch?statut=${t.key}`}
            aria-current={tab === t.key ? 'page' : undefined}
            className={cn(
              'inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium ring-1 transition-colors',
              tab === t.key ? 'bg-accent-600 text-white ring-accent-500' : 'bg-zinc-900 text-white/65 ring-white/[0.08] hover:text-white'
            )}
          >
            {t.label}
            <span className={cn('rounded-full px-2 py-0.5 text-xs', tab === t.key ? 'bg-white/20' : 'bg-white/[0.07]')}>{count(t.key)}</span>
          </Link>
        ))}
      </nav>

      <Panel title="Services et travaux">
        {rows.length > 0 ? (
          <ul className="flex flex-col gap-3">
            {rows.map((r) => (
              <RequestEditor key={r.id} r={r} />
            ))}
          </ul>
        ) : (
          <EmptyState icon={Inbox} title="Aucune demande ici" text="Les demandes envoyées par les clients avec « Demander un devis gratuit » arrivent dans cette liste." />
        )}
      </Panel>

      <div id="papiers" className="scroll-mt-24">
        <Panel title="Dossiers papiers en cours" action={<span className="text-sm text-white/50">{cases.length}</span>}>
          {cases.length > 0 ? (
            <ul className="flex flex-col gap-3">
              {cases.map((c) => (
                <CaseEditor key={c.id} c={c} />
              ))}
            </ul>
          ) : (
            <EmptyState icon={FileText} title="Aucun dossier en cours" text="Les dossiers ouverts par les clients depuis « Papiers » apparaissent ici." />
          )}
        </Panel>
      </div>
    </div>
  );
}
