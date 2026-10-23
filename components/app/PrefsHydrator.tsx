'use client';
// components/app/PrefsHydrator.tsx — loads saved preferences after the first paint, so server and client markup match
import { useEffect } from 'react';
import { useCurrencyStore, useShellStore, useSkyStore } from '@/lib/store';

export function PrefsHydrator() {
  useEffect(() => {
    useCurrencyStore.persist.rehydrate();
    useShellStore.persist.rehydrate();
    useSkyStore.persist.rehydrate();
  }, []);
  return null;
}
