'use client';
// components/landing/AuthLinks.tsx — landing links that know whether the visitor is signed in:
// signed-in visitors get a "Tableau de bord" button back to their space instead of the sign-in forms
import Link from 'next/link';
import { createContext, useContext } from 'react';
import { LayoutDashboard, UserRound } from 'lucide-react';

const HomeContext = createContext<string | null>(null);

export function LandingAuth({ home, children }: { home: string | null; children: React.ReactNode }) {
  return <HomeContext.Provider value={home}>{children}</HomeContext.Provider>;
}

/** the signed-in visitor's space ('/dashboard' or '/admin'), or null for visitors */
export function useAccountHome() {
  return useContext(HomeContext);
}

/** "Demander un devis gratuit": sign-up for visitors, the request form for signed-in clients */
export function StartLink({
  className,
  signedInClassName,
  ...props
}: Omit<React.ComponentProps<typeof Link>, 'href'> & { signedInClassName?: string }) {
  const home = useContext(HomeContext);
  return <Link {...props} className={home && signedInClassName ? signedInClassName : className} href={home ? '/dashboard?devis=1' : '/auth/register'} />;
}

/** "Se connecter" for visitors, "Tableau de bord" (back to their space) once signed in */
export function AccountLink({
  className,
  signedInClassName,
  guestLabel = 'Se connecter',
  signedInLabel = 'Tableau de bord',
  icon,
}: {
  className?: string;
  signedInClassName?: string;
  guestLabel?: string;
  signedInLabel?: string;
  icon?: 'sm' | 'md';
}) {
  const home = useContext(HomeContext);
  const Icon = home ? LayoutDashboard : UserRound;
  return (
    <Link href={home ?? '/auth/login'} className={home && signedInClassName ? signedInClassName : className}>
      {icon && <Icon className={icon === 'md' ? 'h-5 w-5' : 'h-4 w-4'} />}
      {home ? signedInLabel : guestLabel}
    </Link>
  );
}
