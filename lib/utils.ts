// lib/utils.ts — Shared utility functions
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// pages render on the server (UTC); clients mostly live in France, so dates are shown in Paris time
const TZ = 'Europe/Paris';
const dayFmt = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: TZ });
const timeFmt = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: TZ });

export function formatDate(date: string | Date): string {
  return dayFmt.format(new Date(date));
}

export function formatTime(date: string | Date): string {
  return timeFmt.format(new Date(date));
}

export function formatDatetime(date: string | Date): string {
  return `${formatDate(date)} à ${formatTime(date)}`;
}

export function timeAgo(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true, locale: fr });
}

export function getRenovationPhaseLabel(phase: string): string {
  const labels: Record<string, string> = {
    demolition: 'Démolition',
    structural: 'Gros Œuvre',
    plumbing_electric: 'Plomberie & Électricité',
    tile_paint: 'Carrelage & Peinture',
    final_delivery: 'Livraison Finale',
  };
  return labels[phase] ?? phase;
}

export function getServiceLabel(category: string): string {
  const labels: Record<string, string> = {
    cleaning: 'Ménage & Nettoyage',
    gardening: 'Jardinage',
    plumbing: 'Plomberie',
    electrical: 'Électricité',
    hvac: 'Climatisation',
    seasonal_prep: 'Préparation Saison',
    security_inspection: 'DiarGuard™ Inspection',
  };
  return labels[category] ?? category;
}

export function getStatusColor(status: string): string {
  const map: Record<string, string> = {
    healthy: 'text-emerald-400',
    renovating: 'text-gold',
    renting: 'text-blue-400',
    selling: 'text-purple-400',
    pending: 'text-zinc-400',
    confirmed: 'text-blue-400',
    in_progress: 'text-gold',
    completed: 'text-emerald-400',
    cancelled: 'text-red-400',
    open: 'text-zinc-400',
    locked: 'text-red-400',
    pending_approval: 'text-gold',
    released: 'text-emerald-400',
  };
  return map[status] ?? 'text-zinc-400';
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    healthy: 'Sain',
    renovating: 'En Rénovation',
    renting: 'En Location',
    selling: 'En Vente',
    pending: 'En Attente',
    confirmed: 'Confirmé',
    in_progress: 'En Cours',
    completed: 'Terminé',
    cancelled: 'Annulé',
    open: 'Ouvert',
    locked: 'Verrouillé',
    pending_approval: 'En Approbation',
    released: 'Libéré',
  };
  return labels[status] ?? status;
}
