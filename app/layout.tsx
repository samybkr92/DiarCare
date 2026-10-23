// app/layout.tsx — Root layout
import type { Metadata } from 'next';
import { Archivo, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { PrefsHydrator } from '@/components/app/PrefsHydrator';
import { SkyDirector } from '@/components/landing/SkyDirector';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  title: 'DiarCare — Votre maison en Algérie, entre de bonnes mains',
  description:
    'Gérez, rénovez et valorisez votre patrimoine en Algérie depuis la France en toute sérénité. Alger, Tizi Ouzou, Béjaïa.',
  keywords: ['immobilier algérie', 'gestion patrimoine', 'rénovation algérie', 'diaspora algérienne'],
  // new file names so browsers that remembered an older icon (Safari keeps them a long time) fetch this one
  icons: {
    icon: [
      { url: '/brand/favicon-house.ico', sizes: 'any' },
      { url: '/brand/icon-house.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/brand/favicon-house.ico',
    apple: [{ url: '/brand/apple-icon-house.png', sizes: '180x180' }],
  },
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
      className={`${archivo.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-zinc-950 text-zinc-50 font-sans">
        <PrefsHydrator />
        <SkyDirector />
        {children}
      </body>
    </html>
  );
}
