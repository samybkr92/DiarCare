// lib/labels.ts — every label the app shows, in plain French, in one place

export const WILAYAS = [
  { value: 'Algiers', label: 'Alger' },
  { value: 'Tizi Ouzou', label: 'Tizi Ouzou' },
  { value: 'Bejaia', label: 'Béjaïa' },
] as const;

export const PROPERTY_TYPES = [
  { value: 'apartment', label: 'Appartement' },
  { value: 'villa', label: 'Maison ou villa' },
  { value: 'land', label: 'Terrain' },
  { value: 'commercial', label: 'Local commercial' },
] as const;

/** services a client can book, in the order shown */
export const SERVICES = [
  { value: 'security_inspection', label: 'Visite de contrôle', desc: 'Un agent passe chez vous, vérifie tout et vous envoie des photos.', fromEur: 35 },
  { value: 'cleaning', label: 'Ménage', desc: 'Ménage complet, après travaux ou avant votre arrivée.', fromEur: 45 },
  { value: 'seasonal_prep', label: 'Préparer mon arrivée', desc: 'Clim, eau, gaz, ménage et frigo rempli pour vos vacances.', fromEur: 120 },
  { value: 'plumbing', label: 'Plomberie', desc: 'Fuite, chauffe-eau, surpresseur : dépannage rapide.', fromEur: 65 },
  { value: 'electrical', label: 'Électricité', desc: 'Panne, tableau électrique, mise aux normes.', fromEur: 65 },
  { value: 'hvac', label: 'Climatisation', desc: 'Révision, nettoyage des filtres ou installation.', fromEur: 80 },
  { value: 'gardening', label: 'Jardin et extérieurs', desc: 'Taille, arrosage, oliviers, entretien de la piscine.', fromEur: 35 },
  { value: 'other', label: 'Autre besoin', desc: 'Décrivez-le, nous vous répondons sous 2 heures.', fromEur: 0 },
] as const;

const CATEGORY_LABELS: Record<string, string> = {
  ...Object.fromEntries(SERVICES.map((s) => [s.value, s.label])),
  renovation_quote: 'Devis travaux',
  rental_management: 'Mise en location',
  sale_support: 'Mise en vente',
};
export const categoryLabel = (c: string) => CATEGORY_LABELS[c] ?? c;

/** everything a client can ask for from the "Demander un devis gratuit" button */
export const REQUEST_OPTIONS = [
  ...SERVICES.filter((s) => s.value !== 'other').map((s) => ({ value: s.value, label: s.label })),
  { value: 'renovation_quote', label: 'Travaux ou rénovation' },
  { value: 'rental_management', label: 'Mettre mon bien en location' },
  { value: 'sale_support', label: 'Vendre mon bien' },
  { value: 'other', label: 'Autre besoin' },
];

export const LEGAL_TYPES = [
  { value: 'title_deed', label: 'Titre de propriété (livret foncier)' },
  { value: 'inheritance', label: 'Succession' },
  { value: 'tax', label: 'Impôts et taxes' },
  { value: 'power_of_attorney', label: 'Procuration' },
  { value: 'notary', label: 'Acte chez le notaire' },
] as const;
export const legalLabel = (t: string) => LEGAL_TYPES.find((l) => l.value === t)?.label ?? t;

export const RENOVATION_PHASES = [
  { value: 'demolition', label: 'Démolition' },
  { value: 'structural', label: 'Gros œuvre' },
  { value: 'plumbing_electric', label: 'Plomberie et électricité' },
  { value: 'tile_paint', label: 'Carrelage et peinture' },
  { value: 'final_delivery', label: 'Remise des clés' },
] as const;
export const phaseLabel = (p: string) => RENOVATION_PHASES.find((x) => x.value === p)?.label ?? p;
export const phaseIndex = (p: string) => RENOVATION_PHASES.findIndex((x) => x.value === p);

export const wilayaLabel = (w: string) => WILAYAS.find((x) => x.value === w)?.label ?? w;
export const propertyTypeLabel = (t: string) => PROPERTY_TYPES.find((x) => x.value === t)?.label ?? t;

type Tone = 'neutral' | 'info' | 'progress' | 'success' | 'danger' | 'warning';

const STATUS: Record<string, { label: string; tone: Tone }> = {
  // requests
  pending: { label: 'En attente', tone: 'warning' },
  confirmed: { label: 'Confirmée', tone: 'info' },
  in_progress: { label: 'En cours', tone: 'progress' },
  completed: { label: 'Terminée', tone: 'success' },
  cancelled: { label: 'Annulée', tone: 'neutral' },
  // legal
  open: { label: 'Ouverte', tone: 'warning' },
  // meetings
  scheduled: { label: 'Prévu', tone: 'info' },
  // properties
  healthy: { label: 'Tout va bien', tone: 'success' },
  renovating: { label: 'En travaux', tone: 'progress' },
  renting: { label: 'En location', tone: 'info' },
  selling: { label: 'En vente', tone: 'info' },
  // escrow
  locked: { label: 'Fonds bloqués', tone: 'neutral' },
  pending_approval: { label: 'À valider', tone: 'warning' },
  released: { label: 'Payé', tone: 'success' },
};

export const statusLabel = (s: string) => STATUS[s]?.label ?? s;
export const statusTone = (s: string): Tone => STATUS[s]?.tone ?? 'neutral';
