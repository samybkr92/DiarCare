// components/app/AuthFrame.tsx — shared frame for sign-in and sign-up: illustration on one side, form on the other
import Link from 'next/link';
import { ArrowLeft, Camera, Clock, ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { HouseScene } from '@/components/landing/HouseScene';

export function AuthFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-zinc-950">
      <aside className="relative hidden w-[46%] overflow-hidden lg:block">
        <HouseScene uid="auth" palette="night" viewBox="420 120 900 880" className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />
        <div className="relative z-10 flex h-full flex-col justify-between p-12">
          <Link href="/" aria-label="DiarCare — accueil">
            <Logo size={36} />
          </Link>
          <div>
            <p className="font-wide max-w-md text-3xl leading-tight text-paper">Votre maison en Algérie, entre de bonnes mains.</p>
            <ul className="mt-8 flex flex-col gap-3 text-[15px] text-white/80">
              {[
                { icon: Clock, text: 'Un prix clair sous 2 heures' },
                { icon: Camera, text: 'Des photos à chaque passage' },
                { icon: ShieldCheck, text: 'Vous payez quand c’est fait' },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                    <Icon className="h-4 w-4 text-accent-200" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>

      <main className="flex flex-1 flex-col">
        <div className="relative h-40 overflow-hidden sm:h-52 lg:hidden">
          <HouseScene uid="auth-m" palette="night" viewBox="300 300 1100 600" className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-zinc-950" />
          <Link href="/" aria-label="DiarCare — accueil" className="absolute left-5 top-5">
            <Logo size={30} />
          </Link>
        </div>
        <div className="flex flex-1 items-start justify-center px-5 pb-12 pt-2 sm:items-center sm:px-8 sm:pb-16 lg:py-12">
          <div className="w-full max-w-md">
            <Link href="/" className="mb-8 hidden items-center gap-2 text-sm text-white/50 transition-colors hover:text-white lg:inline-flex">
              <ArrowLeft className="h-4 w-4" /> Retour au site
            </Link>
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
