// app/dashboard/page.tsx — Accueil: what's happening at home, and the one button to ask for anything
import Link from 'next/link';
import { ArrowRight, Building2, CalendarClock, Check, Clock, Hammer, Inbox, Camera, ShieldCheck } from 'lucide-react';
import { getSession, firstName } from '@/lib/session';
import { HouseScene } from '@/components/landing/HouseScene';
import { Panel, StatTile, EmptyState } from '@/components/app/ui';
import { RequestButton } from '@/components/app/RequestButton';
import { AddPropertyButton } from '@/components/app/AddPropertyButton';
import { QuickActions } from '@/components/app/QuickActions';
import { RequestList, type RequestRow } from '@/components/app/RequestList';
import { PropertyCard, type PropertyRow } from '@/components/app/PropertyCard';
import { cn } from '@/lib/utils';

const OPEN = ['pending', 'confirmed', 'in_progress'];

export default async function HomePage() {
  const { supabase, profile } = await getSession();
  const me = profile.id;

  const [{ data: properties }, { data: requests }, { data: renovations }, { data: meetings }] = await Promise.all([
    supabase
      .from('properties')
      .select('id, title, wilaya, address, property_type, status, surface_m2')
      .eq('owner_id', me)
      .order('created_at', { ascending: false }),
    supabase
      .from('service_bookings')
      .select('id, service_category, scheduled_date, status, cost_eur, notes, properties(title)')
      .eq('client_id', me)
      .order('created_at', { ascending: false })
      .limit(5),
    supabase.from('renovations').select('id, properties!inner(owner_id)').eq('properties.owner_id', me).lt('progress_percent', 100),
    supabase
      .from('meetings')
      .select('id, title, scheduled_at')
      .eq('client_id', me)
      .eq('status', 'scheduled')
      .gte('scheduled_at', new Date().toISOString())
      .order('scheduled_at', { ascending: true })
      .limit(1),
  ]);

  const props = (properties ?? []) as PropertyRow[];
  const reqs = (requests ?? []) as unknown as RequestRow[];
  const openCount = reqs.filter((r) => OPEN.includes(r.status)).length;
  const nextMeeting = meetings?.[0];

  const steps = [
    { done: true, label: 'Créer votre compte' },
    { done: props.length > 0, label: 'Ajouter votre bien', href: '/dashboard/properties?ajouter=1' },
    { done: reqs.length > 0, label: 'Faire une première demande', request: true },
    { done: Boolean(profile.phone), label: 'Ajouter votre téléphone', href: '/dashboard/settings' },
    { done: Boolean(nextMeeting), label: 'Réserver un appel de bienvenue', href: '/dashboard/meetings' },
  ];
  const doneCount = steps.filter((s) => s.done).length;

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {/* welcome */}
      <section className="grid overflow-hidden rounded-[2rem] bg-zinc-900 ring-1 ring-white/[0.06] lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col justify-center gap-6 p-6 sm:p-10 xl:p-12">
          <div>
            <p className="text-[15px] text-accent-300">Bonjour {firstName(profile)},</p>
            <h1 className="font-wide mt-2 text-[1.9rem] leading-[1.1] text-paper sm:text-4xl xl:text-[2.75rem]">
              Votre maison en Algérie, suivie d’ici.
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/60 sm:text-base">
              Dites-nous ce dont vous avez besoin : visite, ménage, travaux ou papiers. Nous vous envoyons un prix clair, puis
              des photos à chaque étape.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <RequestButton className="btn-lg shadow-glow">Demander un devis gratuit</RequestButton>
            {props.length === 0 ? (
              <AddPropertyButton variant="ghost" className="btn-lg" label="Ajouter mon bien" />
            ) : (
              <Link href="/dashboard/properties" className="btn-ghost btn-lg">
                Voir mes biens
              </Link>
            )}
          </div>
          <ul className="grid gap-3 text-sm text-white/65 sm:grid-cols-3">
            {[
              { icon: Clock, text: 'Devis gratuit, sans engagement' },
              { icon: Camera, text: 'Photos à chaque passage' },
              { icon: ShieldCheck, text: 'Vous payez à la validation' },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2.5">
                <Icon className="h-4 w-4 shrink-0 text-accent-300" />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative h-56 sm:h-72 lg:h-auto lg:min-h-[380px]">
          <HouseScene uid="home-hero" palette="dusk" viewBox="260 180 1200 820" />
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-zinc-900 to-transparent lg:block" />
        </div>
      </section>

      {/* figures */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatTile label="Mes biens" value={props.length} icon={Building2} href="/dashboard/properties" />
        <StatTile label="Demandes en cours" value={openCount} icon={Inbox} href="/dashboard/services#mes-demandes" />
        <StatTile label="Chantiers en cours" value={renovations?.length ?? 0} icon={Hammer} href="/dashboard/renovations" />
        <StatTile
          label="Prochain rendez-vous"
          value={nextMeeting ? new Date(nextMeeting.scheduled_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', timeZone: 'Europe/Paris' }) : '—'}
          icon={CalendarClock}
          href="/dashboard/meetings"
        />
      </section>

      {/* requests + getting started */}
      <section className="grid gap-6 xl:grid-cols-3">
        <Panel
          title="Mes dernières demandes"
          className="xl:col-span-2"
          action={
            reqs.length > 0 && (
              <Link href="/dashboard/services#mes-demandes" className="inline-flex items-center gap-1.5 text-sm text-accent-300 hover:text-accent-200">
                Tout voir <ArrowRight className="h-4 w-4" />
              </Link>
            )
          }
        >
          {reqs.length > 0 ? (
            <>
              <RequestList rows={reqs} />
              <div className="mt-auto pt-6">
                <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-white/55">Besoin d’autre chose pour votre maison ?</p>
                  <RequestButton className="!px-5 !py-2.5">Demander un devis gratuit</RequestButton>
                </div>
              </div>
            </>
          ) : (
            <EmptyState
              icon={Inbox}
              title="Aucune demande pour l’instant"
              text="Une visite, un ménage, un devis de travaux ? Décrivez votre besoin, l’équipe vous envoie un devis gratuit."
            >
              <RequestButton className="btn-lg">Demander un devis gratuit</RequestButton>
            </EmptyState>
          )}
        </Panel>

        {doneCount === steps.length ? (
          <Panel title="Besoin d’aide ?">
            <div className="flex flex-1 flex-col gap-4">
              <p className="text-[15px] leading-relaxed text-white/60">
                Une question sur un devis, une photo ou un papier ? Écrivez-nous ou parlons-en en vidéo.
              </p>
              <ul className="flex flex-col gap-2 text-sm text-white/65">
                <li className="flex items-center gap-2.5"><Clock className="h-4 w-4 text-accent-300" /> Devis gratuit, sans engagement</li>
                <li className="flex items-center gap-2.5"><CalendarClock className="h-4 w-4 text-accent-300" /> Appel vidéo sur rendez-vous</li>
              </ul>
              <div className="mt-auto flex flex-col gap-2">
                <Link href="/dashboard/meetings" className="btn-primary w-full !py-3.5">Réserver un appel</Link>
                <RequestButton preset="other" variant="ghost" className="w-full !py-3.5">Poser une question</RequestButton>
              </div>
            </div>
          </Panel>
        ) : (
        <Panel title="Pour bien démarrer" action={<span className="text-sm text-white/50">{doneCount}/{steps.length}</span>}>
          <div className="mb-5 h-2 overflow-hidden rounded-full bg-white/[0.06]">
            <div className="h-full rounded-full bg-accent-500" style={{ width: `${(doneCount / steps.length) * 100}%` }} />
          </div>
          <ol className="flex flex-col gap-2">
            {steps.map((s) => {
              const inner = (
                <>
                  <span
                    className={cn(
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-full ring-1',
                      s.done ? 'bg-emerald-400/15 text-emerald-300 ring-emerald-400/30' : 'text-white/40 ring-white/15'
                    )}
                  >
                    {s.done ? <Check className="h-4 w-4" /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
                  </span>
                  <span className={cn('flex-1 text-left text-[15px]', s.done ? 'text-white/45 line-through decoration-white/20' : 'text-paper')}>
                    {s.label}
                  </span>
                  {!s.done && <ArrowRight className="h-4 w-4 text-accent-300" />}
                </>
              );
              const row = 'flex w-full items-center gap-3 rounded-xl px-3 py-3 transition-colors';
              if (s.done) return <li key={s.label} className={row}>{inner}</li>;
              return (
                <li key={s.label}>
                  {s.request ? (
                    <RequestButton className={cn(row, '!justify-start !bg-transparent !p-3 !font-normal hover:!bg-white/[0.05]')}>{inner}</RequestButton>
                  ) : (
                    <Link href={s.href!} className={cn(row, 'hover:bg-white/[0.05]')}>
                      {inner}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </Panel>
        )}
      </section>

      {/* quick actions */}
      <Panel title="Que voulez-vous faire ?">
        <QuickActions />
      </Panel>

      {/* properties */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-wide text-lg text-paper">Mes biens</h2>
          {props.length > 0 && (
            <Link href="/dashboard/properties" className="inline-flex items-center gap-1.5 text-sm text-accent-300 hover:text-accent-200">
              Tout voir <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {props.slice(0, 3).map((p) => (
            <PropertyCard key={p.id} p={p}>
              <RequestButton className="!px-4 !py-2.5">Demander un service</RequestButton>
            </PropertyCard>
          ))}
          {props.length < 3 && (
            <div
              className={cn(
                'flex min-h-[280px] flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-white/15 p-6 text-center',
                props.length === 0 && 'sm:col-span-2 xl:col-span-3',
                props.length === 1 && 'xl:col-span-2',
                props.length === 2 && 'sm:col-span-2 xl:col-span-1'
              )}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-300">
                <Building2 className="h-6 w-6" />
              </span>
              <div>
                <p className="font-wide text-base text-paper">{props.length === 0 ? 'Ajoutez votre premier bien' : 'Un autre bien ?'}</p>
                <p className="mx-auto mt-1.5 max-w-xs text-sm text-white/55">Alger, Tizi Ouzou ou Béjaïa : maison, appartement, terrain ou local.</p>
              </div>
              <AddPropertyButton label="Ajouter un bien" />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
