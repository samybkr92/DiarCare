// ─────────────────────────────────────────────
// DiarCare — Domain TypeScript Interfaces
// ─────────────────────────────────────────────

export type UserRole = 'client' | 'admin' | 'partner';
export type Wilaya = 'Algiers' | 'Tizi Ouzou' | 'Bejaia';
export type PropertyType = 'apartment' | 'villa' | 'land' | 'commercial';
export type PropertyStatus = 'healthy' | 'renovating' | 'renting' | 'selling';

export type RenovationPhase =
  | 'demolition'
  | 'structural'
  | 'plumbing_electric'
  | 'tile_paint'
  | 'final_delivery';

export type EscrowStatus = 'locked' | 'pending_approval' | 'released';
export type MediaType = 'image' | 'video' | '360_spin';
export type ServiceCategory =
  | 'cleaning'
  | 'gardening'
  | 'plumbing'
  | 'electrical'
  | 'hvac'
  | 'seasonal_prep'
  | 'security_inspection'
  | 'renovation_quote'
  | 'rental_management'
  | 'sale_support'
  | 'other';

export type BookingStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
export type LegalCaseType = 'title_deed' | 'inheritance' | 'tax' | 'power_of_attorney' | 'notary';
export type MeetingStatus = 'scheduled' | 'in_progress' | 'completed' | 'cancelled';

// ─── User ────────────────────────────────────
export interface User {
  id: string;
  email: string;
  role: UserRole;
  full_name: string;
  phone?: string;
  country_residence: string;
  created_at: string;
  avatar_url?: string;
}

// ─── Property ────────────────────────────────
export interface Property {
  id: string;
  owner_id: string;
  title: string;
  wilaya: Wilaya;
  address: string;
  property_type: PropertyType;
  status: PropertyStatus;
  thumbnail_url?: string;
  surface_m2?: number;
  estimated_value_eur?: number;
  created_at: string;
}

// ─── Renovation ──────────────────────────────
export interface Renovation {
  id: string;
  property_id: string;
  title: string;
  current_phase: RenovationPhase;
  total_budget_eur: number;
  spent_eur: number;
  escrow_status: EscrowStatus;
  progress_percent: number;
  start_date: string;
  estimated_completion: string;
  assigned_manager_id?: string;
  created_at: string;
}

export interface RenovationUpdate {
  id: string;
  renovation_id: string;
  media_url: string;
  media_type: MediaType;
  notes?: string;
  field_manager_name?: string;
  created_at: string;
}

// ─── Service Booking ─────────────────────────
export interface ServiceBooking {
  id: string;
  client_id: string;
  property_id: string;
  service_category: ServiceCategory;
  scheduled_date: string;
  status: BookingStatus;
  cost_eur: number;
  notes?: string;
  assigned_partner_id?: string;
  created_at: string;
}

// ─── Legal Case ──────────────────────────────
export interface LegalCase {
  id: string;
  client_id: string;
  property_id: string;
  case_type: LegalCaseType;
  status: 'open' | 'in_progress' | 'completed';
  assigned_notary?: string;
  description?: string;
  documents: LegalDocument[];
  created_at: string;
}

export interface LegalDocument {
  id: string;
  legal_case_id: string;
  name: string;
  file_url: string;
  uploaded_at: string;
}

// ─── Meeting ─────────────────────────────────
export interface Meeting {
  id: string;
  client_id: string;
  admin_id?: string;
  title: string;
  scheduled_at: string;
  duration_minutes: number;
  meeting_url?: string;
  status: MeetingStatus;
  notes?: string;
  created_at: string;
}

// ─── Real Estate Listing ─────────────────────
export interface RealEstateListing {
  id: string;
  property_id: string;
  listing_type: 'sale' | 'rent';
  asking_price_eur?: number;
  monthly_rent_eur?: number;
  is_active: boolean;
  tenant_name?: string;
  tenant_phone?: string;
  lease_start?: string;
  lease_end?: string;
  created_at: string;
}

// ─── Currency ────────────────────────────────
export interface CurrencyRate {
  eur_to_dzd: number;
  updated_at: string;
}

// ─── Dashboard Stats ─────────────────────────
export interface DashboardStats {
  total_properties: number;
  active_renovations: number;
  pending_services: number;
  open_legal_cases: number;
  upcoming_meetings: number;
  total_portfolio_value_eur: number;
}
