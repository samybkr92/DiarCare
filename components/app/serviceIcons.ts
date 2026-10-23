// components/app/serviceIcons.ts — one icon per kind of request
import { Droplets, Eye, Hammer, KeyRound, Leaf, Luggage, MessageCircle, Snowflake, Sparkles, Tag, Zap, type LucideIcon } from 'lucide-react';

export const SERVICE_ICONS: Record<string, LucideIcon> = {
  security_inspection: Eye,
  cleaning: Sparkles,
  seasonal_prep: Luggage,
  plumbing: Droplets,
  electrical: Zap,
  hvac: Snowflake,
  gardening: Leaf,
  other: MessageCircle,
  renovation_quote: Hammer,
  rental_management: KeyRound,
  sale_support: Tag,
};
