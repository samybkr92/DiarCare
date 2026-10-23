// app/dashboard/legal/page.tsx — Papiers: deeds, inheritance, taxes, power of attorney, notary
import Link from 'next/link';
import { FileText, Gavel, Landmark, PenLine, Receipt, ScrollText, Users, Video } from 'lucide-react';
import { getSession } from '@/lib/session';
import { LEGAL_TYPES, legalLabel } from '@/lib/labels';
import { formatDate } from '@/lib/utils';
import { EmptyState, PageHeader, Panel, StatusPill } from '@/components/app/ui';
import { OpenCaseButton } from '@/components/app/OpenCaseButton';

const DETAILS: Record<string, { icon: typeof FileText; text: string }> = {
  title_deed: { icon: ScrollText, text: 'Obtenir ou régulariser le livret foncier et l’acte de propriété.' },
  inheritance: { icon: Users, text: 'Partage entre héritiers, acte de notoriété, frédha.' },
  tax: { icon: Receipt, text: 'Taxe foncière, impôts sur les loyers, attestations fiscales.' },
  power_of_attorney: { icon: PenLine, text: 'Faire agir une personne de confiance pour vous, en toute sécurité.' },
  notary: { icon: Landmark, text: 'Vente, achat, donation : préparation et suivi chez le notaire.' },
};

type Case = {
  id: string;
  case_type: string;
  status: string;
  assigned_notary: string | null;
  description: string | null;
  created_at: string;
  properties: { title: string } | null;
  legal_documents: { id: string; name: string; file_url: string }[];
};

export default async function LegalPage() {
  const { supabase, profile } = await getSession();
  const { data } = await supabase
    .from('legal_cases')
    .select('id, case_type, status, assigned_notary, description, created_at, properties(title), legal_documents(id, name, file_url)')
    .eq('client_id', profile.id)
    .order('created_at', { ascending: false });
  const cases = (data ?? []) as unknown as Case[];

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        title="Papiers"
        subtitle="Actes, succession, impôts, procuration : nous avançons avec des notaires et avocats de confiance, vous suivez tout ici."
        actions={<OpenCaseButton className="btn-lg shadow-glow" />}
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {LEGAL_TYPES.map((t) => {
          const { icon: Icon, text } = DETAILS[t.value];
          return (
            <article key={t.value} className="flex flex-col gap-5 rounded-3xl bg-zinc-900 p-6 ring-1 ring-white/[0.06]">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-300">
                <Icon className="h-6 w-6" />
              </span>
              <div className="flex-1">
                <h2 className="font-wide text-base text-paper">{t.label}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-white/55">{text}</p>
              </div>
              <OpenCaseButton preset={t.value} variant="ghost" className="self-start !px-5 !py-2.5">
                Ouvrir un dossier
              </OpenCaseButton>
            </article>
          );
        })}
        <article className="flex flex-col gap-5 rounded-3xl bg-accent-600/15 p-6 ring-1 ring-accent-500/30">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-500/25 text-accent-200">
            <Gavel className="h-6 w-6" />
          </span>
          <div className="flex-1">
            <h2 className="font-wide text-base text-paper">Vous ne savez pas par où commencer ?</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-white/65">Expliquez-nous la situation en appel vidéo : 30 minutes, gratuit.</p>
          </div>
          <Link href="/dashboard/meetings" className="btn-primary self-start !px-5 !py-2.5">
            <Video className="h-4 w-4" /> Réserver un appel
          </Link>
        </article>
      </section>

      <Panel title="Mes dossiers" action={<span className="text-sm text-white/50">{cases.length}</span>}>
        {cases.length > 0 ? (
          <ul className="flex flex-col divide-y divide-white/[0.06]">
            {cases.map((c) => (
              <li key={c.id} className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0">
                  <p className="text-[15px] font-medium text-paper">{legalLabel(c.case_type)}</p>
                  <p className="mt-1 text-[13px] text-white/50">
                    Ouvert le {formatDate(c.created_at)}
                    {c.properties?.title ? ` · ${c.properties.title}` : ''}
                    {c.assigned_notary ? ` · Suivi par ${c.assigned_notary}` : ''}
                  </p>
                  {c.description && <p className="mt-2 max-w-3xl text-sm text-white/60">{c.description}</p>}
                  {c.legal_documents?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {c.legal_documents.map((d) => (
                        <a
                          key={d.id}
                          href={d.file_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-white/75 hover:bg-white/10"
                        >
                          <FileText className="h-3.5 w-3.5" /> {d.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
                <StatusPill status={c.status} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            icon={FileText}
            title="Aucun dossier ouvert"
            text="Choisissez une démarche ci-dessus. Un juriste vous rappelle sous 48 heures et vous dit exactement quels papiers réunir."
          >
            <OpenCaseButton className="btn-lg" />
          </EmptyState>
        )}
      </Panel>
    </div>
  );
}
