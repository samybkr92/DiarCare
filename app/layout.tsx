// app/layout.tsx — Root layout
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';

export const metadata: Metadata = {
  title: 'DiarCare — Gestion de Patrimoine Algérien',
  description:
    'Gérez, rénovez et valorisez votre patrimoine en Algérie depuis la France en toute sérénité. Algiers, Tizi Ouzou, Béjaïa.',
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
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-zinc-950 text-zinc-50 font-sans">
        {children}
      </body>
    </html>
  );
}
