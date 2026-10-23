// app/dashboard/real-estate/page.tsx — Location & vente: we find tenants or buyers and handle everything on site
import { Check, KeyRound, Megaphone, Tag } from 'lucide-react';
import { getSession } from '@/lib/session';
import { formatDate } from '@/lib/utils';
import { EmptyState, PageHeader, Panel } from '@/components/app/ui';
import { RequestButton } from '@/components/app/RequestButton';
import { RequestList, type RequestRow } from '@/components/app/RequestList';
import { Money } from '@/components/app/Money';
import { HouseScene } from '@/components/landing/HouseScene';

type Listing = {
  id: string;
  listing_type: 'sale' | 'rent';
  asking_price_eur: number | null;
  monthly_rent_eur: number | null;
  is_active: boolean;
  tenant_name: string | null;
  lease_end: string | null;
  properties: { title: string; owner_id: string };
};

const OFFERS = [
  {
    preset: 'rental_management',
    icon: KeyRound,
    title: 'Louer mon bien',
    cta: 'Mettre en location',
    scene: { palette: 'night' as const, setting: 'city' as const },
    points: ['Locataires sérieux, dossiers vérifiés', 'Contrat, état des lieux et remise des clés', 'Loyers encaissés et reversés chaque mois', 'Petites réparations gérées sur place'],
  },
  {
    preset: 'sale_support',
    icon: Tag,
    title: 'Vendre mon bien',
    cta: 'Mettre en vente',
    scene: { palette: 'sunset' as const, setting: 'coast' as const },
    points: ['Avis de prix gratuit, basé sur le quartier', 'Photos et annonces sur les bons sites', 'Visites faites par l’équipe', 'Accompagnement jusqu’au notaire'],
  },
];

export default async function RealEstatePage() {
  const { supabase, profile } = await getSession();
  const [{ data: listings }, { data: reqs }] = await Promise.all([
    supabase
      .from('real_estate_listings')
      .select('id, listing_type, asking_price_eur, monthly_rent_eur, is_active, tenant_name, lease_end, properties!inner(title, owner_id)')
      .eq('properties.owner_id', profile.id)
      .order('created_at', { ascending: false }),
    supabase
      .from('service_bookings')
      .select('id, service_category, scheduled_date, status, cost_eur, notes, properties(title)')
      .eq('client_id', profile.id)
      .in('service_category', ['rental_management', 'sale_support'])
      .order('created_at', { ascending: false }),
  ]);
  const ads = (listings ?? []) as unknown as Listing[];
  const rows = (reqs ?? []) as unknown as RequestRow[];

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader title="Location & vente" subtitle="Louez ou vendez votre bien sans vous déplacer : l’équipe s’occupe de tout sur place." />

      <section className="grid gap-6 lg:grid-cols-2">
        {OFFERS.map((o) => (
          <article key={o.preset} className="flex flex-col overflow-hidden rounded-[2rem] bg-zinc-900 ring-1 ring-white/[0.06]">
            <div className="relative h-44 sm:h-52">
              <HouseScene uid={`offer-${o.preset}`} palette={o.scene.palette} setting={o.scene.setting} viewBox="250 250 1150 650" />
            </div>
            <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-300">
                  <o.icon className="h-5 w-5" />
                </span>
                <h2 className="font-wide text-xl text-paper">{o.title}</h2>
              </div>
              <ul className="grid flex-1 gap-2.5 sm:grid-cols-2">
                {o.points.map((pt) => (
                  <li key={pt} className="flex gap-2.5 text-sm text-white/65">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    {pt}
                  </li>
                ))}
              </ul>
              <RequestButton preset={o.preset} className="btn-lg w-full sm:w-auto sm:self-start">
                {o.cta}
              </RequestButton>
            </div>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <Panel title="Mes annonces">
          {ads.length > 0 ? (
            <ul className="flex flex-col gap-3">
              {ads.map((a) => (
                <li key={a.id} className="flex flex-col gap-2 rounded-2xl bg-zinc-950/60 p-4 ring-1 ring-white/[0.05] sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[15px] font-medium text-paper">{a.properties.title}</p>
                    <p className="mt-1 text-[13px] text-white/50">
                      {a.listing_type === 'rent' ? 'En location' : 'En vente'}
                      {a.tenant_name ? ` · Locataire : ${a.tenant_name}` : ''}
                      {a.lease_end ? ` · Bail jusqu’au ${formatDate(a.lease_end)}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[15px] font-medium text-paper">
                      {a.listing_type === 'rent' ? (
                        <>
                          <Money eur={a.monthly_rent_eur} /> <span className="text-sm text-white/50">/ mois</span>
                        </>
                      ) : (
                        <Money eur={a.asking_price_eur} />
                      )}
                    </span>
                    <span className={a.is_active ? 'rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs text-emerald-200' : 'rounded-full bg-white/[0.07] px-2.5 py-1 text-xs text-white/60'}>
                      {a.is_active ? 'Active' : 'Terminée'}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={Megaphone} title="Aucune annonce en ligne" text="Quand votre bien est mis en location ou en vente, l’annonce, le prix et le locataire apparaissent ici.">
              <RequestButton preset="rental_management" variant="ghost">Mettre en location</RequestButton>
            </EmptyState>
          )}
        </Panel>

        <Panel title="Mes demandes">
          {rows.length > 0 ? (
            <>
              <RequestList rows={rows} cancellable />
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                <RequestButton preset="rental_management" variant="ghost" className="!px-5 !py-2.5">Louer un autre bien</RequestButton>
                <RequestButton preset="sale_support" variant="ghost" className="!px-5 !py-2.5">Vendre un bien</RequestButton>
              </div>
            </>
          ) : (
            <EmptyState icon={KeyRound} title="Pas encore de demande" text="Choisissez « Mettre en location » ou « Mettre en vente » : un conseiller vous rappelle pour fixer le bon prix.">
              <RequestButton preset="sale_support" variant="ghost">Mettre en vente</RequestButton>
            </EmptyState>
          )}
        </Panel>
      </section>
    </div>
  );
}
