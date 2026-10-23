// lib/store.ts — Zustand global state
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SkyMode } from '@/lib/sky';
import { User, Property, DashboardStats } from '@/types';

interface AppState {
  // Auth
  user: User | null;
  setUser: (user: User | null) => void;

  // Currency
  eurToDzdRate: number;
  setEurToDzdRate: (rate: number) => void;
  showDzd: boolean;
  toggleCurrency: () => void;

  // Properties
  properties: Property[];
  setProperties: (props: Property[]) => void;
  selectedProperty: Property | null;
  setSelectedProperty: (prop: Property | null) => void;

  // Dashboard
  stats: DashboardStats | null;
  setStats: (stats: DashboardStats) => void;

  // UI
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),

  eurToDzdRate: 147.5,
  setEurToDzdRate: (rate) => set({ eurToDzdRate: rate }),
  showDzd: false,
  toggleCurrency: () => set((state) => ({ showDzd: !state.showDzd })),

  properties: [],
  setProperties: (properties) => set({ properties }),
  selectedProperty: null,
  setSelectedProperty: (selectedProperty) => set({ selectedProperty }),

  stats: null,
  setStats: (stats) => set({ stats }),

  sidebarOpen: true,
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
}));

interface CurrencyStoreState {
  currency: 'EUR' | 'DZD';
  setCurrency: (currency: 'EUR' | 'DZD') => void;
  toggleCurrency: () => void;
}

export const useCurrencyStore = create<CurrencyStoreState>()(
  persist(
    (set) => ({
      currency: 'EUR',
      setCurrency: (currency) => set({ currency }),
      toggleCurrency: () => set((state) => ({ currency: state.currency === 'EUR' ? 'DZD' : 'EUR' })),
    }),
    { name: 'diarcare-currency', skipHydration: true }
  )
);

/** small per-device preferences for the app shell, kept in localStorage */
interface ShellState {
  collapsed: boolean;
  toggleCollapsed: () => void;
  requestOpen: boolean;
  requestPreset: string | null;
  openRequest: (preset?: string | null) => void;
  closeRequest: () => void;
}

export const useShellStore = create<ShellState>()(
  persist(
    (set) => ({
      collapsed: false,
      toggleCollapsed: () => set((s) => ({ collapsed: !s.collapsed })),
      requestOpen: false,
      requestPreset: null,
      openRequest: (preset = null) => set({ requestOpen: true, requestPreset: preset }),
      closeRequest: () => set({ requestOpen: false }),
    }),
    { name: 'diarcare-shell', partialize: (s) => ({ collapsed: s.collapsed }), skipHydration: true }
  )
);

/** the sky ambiance chosen by the visitor ('auto' follows the real time in Algiers) */
interface SkyState {
  mode: SkyMode;
  setMode: (mode: SkyMode) => void;
}

export const useSkyStore = create<SkyState>()(
  persist((set) => ({ mode: 'auto', setMode: (mode) => set({ mode }) }), { name: 'diarcare-sky', skipHydration: true })
);
