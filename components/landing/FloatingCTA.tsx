'use client';
// components/landing/FloatingCTA.tsx — glass button with a red-glowing edge,
// shown between the hero and the closing section
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function FloatingCTA() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.9;
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 900;
      setShown(pastHero && !nearEnd);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={cn(
        'fixed bottom-6 left-1/2 z-40 -translate-x-1/2 transition-all duration-500',
        shown ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      )}
    >
      <Link href="/auth/register" className="btn-glass whitespace-nowrap">
        Demander une estimation
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
