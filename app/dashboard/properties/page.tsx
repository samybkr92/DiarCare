// app/dashboard/properties/page.tsx — Mes biens
import Link from 'next/link';
import { Eye, Hammer, KeyRound } from 'lucide-react';
import { getSession } from '@/lib/session';
import { PageHeader } from '@/components/app/ui';
import { AddPropertyButton } from '@/components/app/AddPropertyButton';
import { RequestButton } from '@/components/app/RequestButton';
import { PropertyCard, type PropertyRow } from '@/components/app/PropertyCard';
import { AlgerScene, BejaiaScene, KabylieScene } from '@/components/landing/WilayaScenes';
import { cn } from '@/lib/utils';

const HELP = [
  { icon: Eye, title: 'Des visites régulières', text: 'Un agent passe, vérifie l’eau, l’électricité, les fenêtres, et vous envoie des photos.', preset: 'security_inspection' },
  { icon: Hammer, title: 'Des travaux suivis', text: 'Devis détaillé, chantier en photos, vous payez chaque étape quand elle est validée.', preset: 'renovation_quote' },
  { icon: KeyRound, title: 'Louer ou vendre', text: 'Nous trouvons les locataires ou les acheteurs et gérons tout sur place.', preset: 'rental_management' },
];

export default async function PropertiesPage({ searchParams }: { searchParams: { ajouter?: string } }) {
  const { supabase, profile } = await getSession();
  const { data } = await supabase
    .from('properties')
    .select('id, title, wilaya, address, property_type, status, surface_m2')
    .eq('owner_id', profile.id)
    .order('created_at', { ascending: false });
  const props = (data ?? []) as PropertyRow[];
  const autoOpen = searchParams.ajouter === '1';

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        title="Mes biens"
        subtitle="Les maisons, appartements et terrains dont nous nous occupons pour vous."
        actions={<AddPropertyButton className="btn-lg" autoOpen={autoOpen} />}
      />

      {props.length === 0 ? (
        <section className="grid overflow-hidden rounded-[2rem] bg-zinc-900 ring-1 ring-white/[0.06] lg:grid-cols-2">
          <div className="grid h-64 grid-cols-3 sm:h-80 lg:h-auto lg:min-h-[420px]">
            <AlgerScene uid="empty-alger" />
            <KabylieScene uid="empty-kabylie" />
            <BejaiaScene uid="empty-bejaia" />
          </div>
          <div className="flex flex-col justify-center gap-5 p-6 sm:p-10">
            <h2 className="font-wide text-2xl leading-tight text-paper sm:text-3xl">Ajoutez votre premier bien</h2>
            <p className="text-[15px] leading-relaxed text-white/60">
              Indiquez simplement la wilaya, le type de bien et le quartier. Ensuite, vous pourrez demander une visite, un ménage
              ou des travaux en un clic.
            </p>
            <ul className="flex flex-col gap-2 text-sm text-white/60">
              <li>• Alger, Tizi Ouzou ou Béjaïa</li>
              <li>• Maison, appartement, terrain ou local commercial</li>
              <li>• Moins d’une minute</li>
            </ul>
            <div>
              <AddPropertyButton className="btn-lg" label="Ajouter mon bien" />
            </div>
          </div>
        </section>
      ) : (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {props.map((p) => (
            <PropertyCard key={p.id} p={p}>
              <RequestButton className="!px-4 !py-2.5">Demander un service</RequestButton>
              <Link href="/dashboard/renovations" className="btn-ghost !px-4 !py-2.5">
                Travaux
              </Link>
            </PropertyCard>
          ))}
          <div
            className={cn(
              'flex min-h-[280px] flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-white/15 p-6 text-center',
              props.length % 2 === 0 && 'sm:col-span-2',
              props.length % 3 === 1 && 'xl:col-span-2',
              props.length % 3 === 2 && 'xl:col-span-1',
              props.length % 3 === 0 && 'xl:col-span-3'
            )}
          >
            <p className="font-wide text-base text-paper">Un autre bien ?</p>
            <p className="max-w-xs text-sm text-white/55">Ajoutez-le pour en confier aussi l’entretien à l’équipe.</p>
            <AddPropertyButton label="Ajouter un bien" />
          </div>
        </section>
      )}

      <section className="grid gap-4 md:grid-cols-3">
        {HELP.map(({ icon: Icon, title, text, preset }) => (
          <div key={title} className="flex flex-col gap-4 rounded-3xl bg-zinc-900 p-6 ring-1 ring-white/[0.06]">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-300">
              <Icon className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <h3 className="font-wide text-base text-paper">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/55">{text}</p>
            </div>
            <RequestButton preset={preset} variant="ghost" className="self-start !px-4 !py-2.5">
              Demander un devis
            </RequestButton>
          </div>
        ))}
      </section>
    </div>
  );
}
