// lib/admins.ts — accounts allowed to access the admin area.
// Configured via NEXT_PUBLIC_ADMIN_EMAILS (comma-separated); falls back to the original owner accounts.
// Note: if using supabase/migrations/20261023_owner_admins.sql, keep is_owner_email() in sync in Postgres.
export const OWNER_EMAILS = ['samyboubekeur92@gmail.com', 'boubekeurcelina43@gmail.com'] as const;

function getAllowedAdminEmails(): readonly string[] {
  const raw = process.env.NEXT_PUBLIC_ADMIN_EMAILS;
  if (!raw || !raw.trim()) return OWNER_EMAILS;
  const parsed = raw
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return parsed.length > 0 ? parsed : OWNER_EMAILS;
}

export function isOwnerEmail(email: string | null | undefined) {
  const normalized = (email ?? '').trim().toLowerCase();
  if (!normalized) return false;
  return getAllowedAdminEmails().includes(normalized);
}

/** an admin role only counts on an allowed admin account */
export function isAdminAccount(role: string | null | undefined, email: string | null | undefined) {
  return role === 'admin' && isOwnerEmail(email);
}
