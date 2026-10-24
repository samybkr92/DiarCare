// components/landing/Services.tsx — the section pins and the cards travel sideways
// as you scroll, on every screen size (see ScrollExperience); on phones and tablets each card
// comes to rest in the middle of the screen
import { ArrowRight, ArrowUpRight, FileText, Hammer, KeyRound, Sparkles, Sun, Trees, Video, Wrench } from 'lucide-react';
import { StartLink } from '@/components/landing/AuthLinks';

const SERVICES = [
  { icon: Hammer, title: 'Rénovation', desc: 'Salle de bain, cuisine, peinture ou rénovation complète, suivie en photos.' },
  { icon: KeyRound, title: 'Clés & visites', desc: 'Nous gardons vos clés et passons vérifier la maison quand vous le souhaitez.' },
  { icon: FileText, title: 'Papiers', desc: 'Livret foncier, actes, successions : nous suivons vos démarches sur place.' },
  { icon: Sun, title: 'Arrivée estivale', desc: 'Clim, eau, gaz et ménage : tout est prêt avant votre arrivée.' },
  { icon: Sparkles, title: 'Ménage', desc: 'Ménage complet, après travaux ou avant votre séjour.' },
  { icon: Wrench, title: 'Dépannage', desc: 'Plomberie, électricité, climatisation.' },
  { icon: Trees, title: 'Extérieurs', desc: 'Jardin, oliviers, façade et piscine.' },
  { icon: Video, title: 'Appel vidéo', desc: 'Parlez de votre projet avec l’équipe, sans vous déplacer.' },
];

const card = 'flex h-[min(58svh,460px)] w-[78vw] max-w-[360px] shrink-0 flex-col items-center rounded-[28px] p-6 text-center sm:h-[min(54svh,600px)] sm:w-[380px] sm:max-w-none sm:p-8 lg:h-[min(58svh,460px)] lg:w-[360px] lg:items-start lg:p-7 lg:text-left';

export function Services() {
  return (
    <section id="services" data-hscroll className="relative flex h-[100svh] flex-col justify-center overflow-hidden">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8">
        <div className="flex flex-col items-center gap-3 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <div>
            <p className="eyebrow text-accent-300">Services</p>
            <h2 className="font-wide mt-3 text-[clamp(2rem,4.5vw,3.75rem)] leading-none">TOUT, SUR PLACE.</h2>
          </div>
          <p className="max-w-xs text-sm text-white/55">Une intervention ponctuelle ou un suivi toute l’année, sur devis.</p>
        </div>
      </div>

      <div className="mt-8 sm:mt-10">
        <div data-hscroll-track className="hscroll-track flex w-max gap-3 sm:gap-4">
          {SERVICES.map((s, i) => (
            <StartLink key={s.title} className={`group relative overflow-hidden bg-zinc-900 ring-1 ring-white/[0.06] transition-colors hover:bg-zinc-800 ${card}`}>
              <span className="pointer-events-none absolute inset-x-0 top-[42%] -translate-y-1/2 text-center font-wide text-[7rem] leading-none text-white/[0.05] tabular-nums transition-colors group-hover:text-white/10 lg:inset-x-auto lg:right-6 lg:top-5 lg:translate-y-0 lg:text-6xl">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.06] text-accent-300 transition-colors group-hover:bg-white/15 group-hover:text-white">
                <s.icon className="h-5 w-5" />
              </span>
              <h3 className="font-wide mt-auto text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55 group-hover:text-white/80">{s.desc}</p>
              <div className="mt-6 flex w-full items-center justify-between border-t border-white/10 pt-5">
                <span className="text-sm font-medium">Sur devis</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition-colors group-hover:border-transparent group-hover:bg-white group-hover:text-ink">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </StartLink>
          ))}
          <StartLink className={`justify-between bg-paper text-ink transition-colors hover:bg-white ${card}`}>
            <p className="font-wide text-[1.7rem] leading-tight sm:text-3xl">UN BESOIN QUI N’EST PAS DANS LA LISTE&nbsp;?</p>
            <span className="inline-flex items-center justify-center gap-2 text-[15px] font-medium lg:justify-start">
              Décrivez-le, nous vous envoyons un devis
              <ArrowRight className="h-4 w-4 shrink-0" />
            </span>
          </StartLink>
        </div>
      </div>

      <div className="mx-auto mt-8 w-full max-w-[1600px] px-5 sm:px-8">
        <div className="h-px w-full bg-white/10">
          <div data-hscroll-progress className="h-px w-full origin-left scale-x-0 bg-paper" />
        </div>
      </div>
    </section>
  );
}
