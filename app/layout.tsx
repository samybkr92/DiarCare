// app/layout.tsx — Root layout
import type { Metadata } from 'next';
import { Manrope, JetBrains_Mono, Instrument_Serif } from 'next/font/google';
import './globals.css';

const sans = Manrope({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });
const display = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-display', display: 'swap' });

export const metadata: Metadata = {
  title: 'DiarCare — Gestion de Patrimoine Algérien',
  description:
    'Gérez, rénovez et valorisez votre patrimoine en Algérie depuis la France en toute sérénité. Alger, Tizi Ouzou, Béjaïa.',
  keywords: ['immobilier algérie', 'gestion patrimoine', 'rénovation algérie', 'diaspora algérienne'],
  openGraph: {
    title: 'DiarCare',
    description: 'Gestion premium de patrimoine immobilier algérien pour la diaspora en France.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${sans.variable} ${mono.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-zinc-950 text-zinc-50 font-sans">
        {children}
      </body>
    </html>
  );
}
