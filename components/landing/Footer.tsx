// components/landing/Footer.tsx
import Link from 'next/link';

const LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Wilayas', href: '#wilayas' },
  { label: 'Tarifs', href: '#tarifs' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-wide text-3xl">DIARCARE</p>
          <p className="mt-2 max-w-xs text-sm text-white/55">Gestion, rénovation et protection des maisons de la diaspora algérienne.</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} className="text-white/65 transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
          <Link href="/auth/login" className="text-white/65 transition-colors hover:text-white">
            Espace client
          </Link>
        </nav>
      </div>
      <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:justify-between">
        <p>© 2026 DiarCare. Tous droits réservés.</p>
        <p>Alger · Tizi Ouzou · Béjaïa</p>
      </div>
    </footer>
  );
}
