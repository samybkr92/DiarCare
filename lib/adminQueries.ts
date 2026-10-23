// lib/adminQueries.ts — column lists shared by the team pages
export const REQUEST_COLUMNS =
  'id, service_category, scheduled_date, status, cost_eur, notes, created_at, client:users!service_bookings_client_id_fkey(full_name, email, phone), properties(title, wilaya, address)';

export const CASE_COLUMNS =
  'id, case_type, status, assigned_notary, description, created_at, client:users!legal_cases_client_id_fkey(full_name, email), properties(title)';

export const MEETING_COLUMNS =
  'id, title, scheduled_at, duration_minutes, meeting_url, status, notes, client:users!meetings_client_id_fkey(full_name, email, phone)';
