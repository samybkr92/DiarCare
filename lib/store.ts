// lib/store.ts — Zustand global state
import { create } from 'zustand';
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

export const useCurrencyStore = create<CurrencyStoreState>((set) => ({
  currency: 'EUR',
  setCurrency: (currency) => set({ currency }),
  toggleCurrency: () => set((state) => ({ currency: state.currency === 'EUR' ? 'DZD' : 'EUR' })),
}));
