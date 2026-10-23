// components/landing/Footer.tsx
import Link from 'next/link';

const COLUMNS = [
  {
    title: 'Services',
    links: [
      { label: 'Rénovation', href: '#services' },
      { label: 'DiarGuard™', href: '#services' },
      { label: 'Livret foncier', href: '#services' },
      { label: 'Tarifs', href: '#tarifs' },
    ],
  },
  {
    title: 'Wilayas',
    links: [
      { label: 'Alger', href: '#wilayas' },
      { label: 'Tizi Ouzou', href: '#wilayas' },
      { label: 'Béjaïa', href: '#wilayas' },
    ],
  },
  {
    title: 'Espace',
    links: [
      { label: 'Connexion', href: '/auth/login' },
      { label: 'Créer un compte', href: '/auth/register' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-display text-4xl text-bone">DiarCare</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500">
            Gestion, rénovation et protection des biens de la diaspora algérienne.
          </p>
          <div className="mt-6 space-y-1 text-sm text-zinc-400">
            <p className="select-all">+33 1 89 70 00 00</p>
            <p className="select-all">contact@diarcare.dz</p>
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title} className="md:col-span-2">
            <p className="eyebrow">{col.title}</p>
            <ul className="mt-5 space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith('/') ? (
                    <Link href={link.href} className="text-sm text-zinc-400 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  ) : (
                    <a href={link.href} className="text-sm text-zinc-400 transition-colors hover:text-white">
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-zinc-600 sm:flex-row sm:justify-between">
          <p>© 2026 DiarCare. Tous droits réservés.</p>
          <p>Prix affichés en euros ou en dinars algériens</p>
        </div>
      </div>
    </footer>
  );
}
