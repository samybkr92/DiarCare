// components/landing/Footer.tsx
import { Logo } from '@/components/brand/Logo';
import { AccountLink } from '@/components/landing/AuthLinks';
import { LANDING_LINKS } from '@/components/landing/links';

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1600px] px-5 pb-10 pt-10 sm:px-8">
      <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-end md:justify-between md:text-left">
        <div className="flex flex-col items-center md:items-start">
          <Logo size={44} />
          <p className="mt-3 max-w-xs text-sm text-white/55">Rénovation, entretien et papiers pour les maisons de la diaspora algérienne.</p>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
          {LANDING_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-white/65 transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
          <AccountLink guestLabel="Espace client" className="text-white/65 transition-colors hover:text-white" />
        </nav>
      </div>
      <div className="mt-8 flex flex-col items-center gap-2 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:justify-between">
        <p>© 2026 DiarCare. Tous droits réservés.</p>
        <p>Alger · Tizi Ouzou · Béjaïa</p>
      </div>
    </footer>
  );
}
