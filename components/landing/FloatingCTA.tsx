'use client';
// components/landing/FloatingCTA.tsx — glass pill with a violet glow, floating at the
// bottom between the hero and the contact section
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function FloatingCTA() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 1.2;
      const contact = document.getElementById('contact');
      const atContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.8 : false;
      setShown(pastHero && !atContact);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={cn(
        'fixed bottom-6 left-1/2 z-40 -translate-x-1/2 transition-all duration-500',
        shown ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-8 opacity-0'
      )}
    >
      <Link
        href="/auth/register"
        className="flex items-center gap-3 whitespace-nowrap rounded-full border border-accent-400/50 bg-zinc-950/60 py-2 pl-2 pr-5 text-sm font-medium text-white backdrop-blur-md transition-all hover:border-accent-300"
        style={{ boxShadow: '0 0 30px rgba(139,124,246,0.35)' }}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-500">
          <ArrowRight className="h-4 w-4" />
        </span>
        Demander une estimation
      </Link>
    </div>
  );
}
