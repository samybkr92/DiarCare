'use client';
// components/landing/AuthLinks.tsx — landing links that know whether the visitor is signed in:
// signed-in visitors go straight to their space instead of the sign-up and sign-in forms
import Link from 'next/link';
import { createContext, useContext } from 'react';

const HomeContext = createContext<string | null>(null);

export function LandingAuth({ home, children }: { home: string | null; children: React.ReactNode }) {
  return <HomeContext.Provider value={home}>{children}</HomeContext.Provider>;
}

/** "Demander un devis gratuit": sign-up for visitors, the request form for signed-in clients */
export function StartLink(props: Omit<React.ComponentProps<typeof Link>, 'href'>) {
  const home = useContext(HomeContext);
  return <Link {...props} href={home ? '/dashboard?devis=1' : '/auth/register'} />;
}

/** "Se connecter" for visitors, "Mon espace" once signed in */
export function AccountLink({ className, guestLabel = 'Se connecter', children }: { className?: string; guestLabel?: string; children?: React.ReactNode }) {
  const home = useContext(HomeContext);
  return (
    <Link href={home ?? '/auth/login'} className={className}>
      {children}
      {home ? 'Mon espace' : guestLabel}
    </Link>
  );
}
