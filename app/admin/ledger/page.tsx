// app/admin/ledger/page.tsx — Paiements: money signed, paid and still to collect
import { Banknote, Hammer, Receipt, ShieldCheck, Wallet } from 'lucide-react';
import { getSession } from '@/lib/session';
import { categoryLabel } from '@/lib/labels';
import { formatDate } from '@/lib/utils';
import { EmptyState, PageHeader, Panel, StatTile, StatusPill } from '@/components/app/ui';
import { Money } from '@/components/app/Money';

type Reno = {
  id: string;
  title: string;
  total_budget_eur: number;
  spent_eur: number;
  escrow_status: string;
  properties: { title: string; owner: { full_name: string } | null } | null;
};
type Booking = {
  id: string;
  service_category: string;
  status: string;
  cost_eur: number;
  scheduled_date: string;
  client: { full_name: string } | null;
};

export default async function LedgerPage() {
  const { supabase } = await getSession();
  const [{ data: renos }, { data: bookings }] = await Promise.all([
    supabase
      .from('renovations')
      .select('id, title, total_budget_eur, spent_eur, escrow_status, properties(title, owner:users!properties_owner_id_fkey(full_name))')
      .order('created_at', { ascending: false }),
    supabase
      .from('service_bookings')
      .select('id, service_category, status, cost_eur, scheduled_date, client:users!service_bookings_client_id_fkey(full_name)')
      .gt('cost_eur', 0)
      .neq('status', 'cancelled')
      .order('scheduled_date', { ascending: false })
      .limit(50),
  ]);
  const works = (renos ?? []) as unknown as Reno[];
  const services = (bookings ?? []) as unknown as Booking[];

  const sum = (xs: number[]) => xs.reduce((a, b) => a + Number(b || 0), 0);
  const signed = sum(works.map((w) => w.total_budget_eur));
  const paid = sum(works.map((w) => w.spent_eur));
  const toValidate = works.filter((w) => w.escrow_status === 'pending_approval').length;
  const billed = sum(services.filter((s) => s.status === 'completed').map((s) => s.cost_eur));
  const toCollect = sum(services.filter((s) => s.status !== 'completed').map((s) => s.cost_eur));

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader title="Paiements" subtitle="Les montants des chantiers et des services, payés ou à encaisser." />

      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatTile label="Travaux signés" value={<Money eur={signed} />} icon={Hammer} />
        <StatTile label="Déjà versé aux artisans" value={<Money eur={paid} />} icon={Wallet} hint={signed ? `${Math.round((paid / signed) * 100)} %` : undefined} />
        <StatTile label="Services réalisés" value={<Money eur={billed} />} icon={Receipt} />
        <StatTile label="Services à encaisser" value={<Money eur={toCollect} />} icon={Banknote} />
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <Panel title="Chantiers" action={toValidate > 0 && <span className="inline-flex items-center gap-1.5 text-sm text-amber-200"><ShieldCheck className="h-4 w-4" /> {toValidate} à valider</span>}>
          {works.length > 0 ? (
            <ul className="flex flex-col gap-3">
              {works.map((w) => {
                const pct = Number(w.total_budget_eur) ? Math.min(100, (Number(w.spent_eur) / Number(w.total_budget_eur)) * 100) : 0;
                return (
                  <li key={w.id} className="rounded-2xl bg-zinc-950/60 p-4 ring-1 ring-white/[0.05]">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-[15px] font-medium text-paper">{w.title}</p>
                        <p className="mt-0.5 text-[13px] text-white/50">
                          {w.properties?.title} · {w.properties?.owner?.full_name ?? 'Client'}
                        </p>
                      </div>
                      <StatusPill status={w.escrow_status} />
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                      <div className="h-full rounded-full bg-accent-500" style={{ width: `${pct}%` }} />
                    </div>
                    <p className="mt-2 text-[13px] text-white/55">
                      <Money eur={w.spent_eur} className="text-paper" /> versés sur <Money eur={w.total_budget_eur} />
                    </p>
                  </li>
                );
              })}
            </ul>
          ) : (
            <EmptyState icon={Hammer} title="Aucun chantier" text="Les budgets des chantiers créés dans « Travaux & photos » s’affichent ici." />
          )}
        </Panel>

        <Panel title="Services chiffrés">
          {services.length > 0 ? (
            <ul className="flex flex-col divide-y divide-white/[0.06]">
              {services.map((s) => (
                <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0">
                  <div>
                    <p className="text-[15px] text-paper">{categoryLabel(s.service_category)}</p>
                    <p className="mt-0.5 text-[13px] text-white/50">
                      {s.client?.full_name ?? 'Client'} · {formatDate(s.scheduled_date)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Money eur={s.cost_eur} className="text-[15px] font-medium text-paper" />
                    <StatusPill status={s.status} />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={Receipt} title="Aucun service chiffré" text="Dès qu’un prix est saisi dans « Demandes », le montant apparaît ici." />
          )}
        </Panel>
      </section>
    </div>
  );
}
