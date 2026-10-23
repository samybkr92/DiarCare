// app/dashboard/services/page.tsx — Services: pick one, get a price, follow it
import { Inbox } from 'lucide-react';
import { getSession } from '@/lib/session';
import { SERVICES } from '@/lib/labels';
import { EmptyState, PageHeader, Panel } from '@/components/app/ui';
import { RequestButton } from '@/components/app/RequestButton';
import { RequestList, type RequestRow } from '@/components/app/RequestList';
import { Money } from '@/components/app/Money';
import { SERVICE_ICONS } from '@/components/app/serviceIcons';

export default async function ServicesPage() {
  const { supabase, profile } = await getSession();
  const { data } = await supabase
    .from('service_bookings')
    .select('id, service_category, scheduled_date, status, cost_eur, notes, properties(title)')
    .eq('client_id', profile.id)
    .order('created_at', { ascending: false });
  const rows = (data ?? []) as unknown as RequestRow[];

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        title="Services"
        subtitle="Choisissez ce dont votre maison a besoin. Nous vous envoyons un prix clair sous 2 heures, sans engagement."
        actions={<RequestButton className="btn-lg shadow-glow">Demander un devis gratuit</RequestButton>}
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {SERVICES.map((s) => {
          const Icon = SERVICE_ICONS[s.value];
          return (
            <article key={s.value} className="flex flex-col gap-5 rounded-3xl bg-zinc-900 p-6 ring-1 ring-white/[0.06]">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-300">
                <Icon className="h-6 w-6" />
              </span>
              <div className="flex-1">
                <h2 className="font-wide text-base text-paper">{s.label}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-white/55">{s.desc}</p>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-white/60">
                  {s.fromEur > 0 ? (
                    <>
                      dès <Money eur={s.fromEur} className="font-semibold text-paper" />
                    </>
                  ) : (
                    'Sur devis'
                  )}
                </span>
                <RequestButton preset={s.value} className="!px-5 !py-2.5">
                  Demander
                </RequestButton>
              </div>
            </article>
          );
        })}
      </section>

      <div id="mes-demandes" className="scroll-mt-24">
        <Panel title="Mes demandes" action={<span className="text-sm text-white/50">{rows.length}</span>}>
          {rows.length > 0 ? (
            <RequestList rows={rows} cancellable />
          ) : (
            <EmptyState
              icon={Inbox}
              title="Vos demandes apparaîtront ici"
              text="Après chaque demande, vous suivez ici le prix, la date et l’avancement : en attente, confirmée, en cours, terminée."
            >
              <RequestButton className="btn-lg">Demander un devis gratuit</RequestButton>
            </EmptyState>
          )}
        </Panel>
      </div>
    </div>
  );
}
