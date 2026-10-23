// lib/admins.ts — the only two accounts that can ever be administrators.
// The database enforces the same list (supabase/migrations/20261023_owner_admins.sql).
export const OWNER_EMAILS = ['samyboubekeur92@gmail.com', 'boubekeurcelina43@gmail.com'] as const;

export function isOwnerEmail(email: string | null | undefined) {
  return OWNER_EMAILS.includes((email ?? '').trim().toLowerCase() as (typeof OWNER_EMAILS)[number]);
}

/** an admin role only counts on one of the two owner accounts */
export function isAdminAccount(role: string | null | undefined, email: string | null | undefined) {
  return role === 'admin' && isOwnerEmail(email);
}
