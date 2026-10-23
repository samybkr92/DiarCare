// lib/auth.ts — where each account lands after signing in
import type { SupabaseClient } from '@supabase/supabase-js';
import { isAdminAccount } from '@/lib/admins';

export function homeFor(role: string | null | undefined, email: string | null | undefined) {
  return isAdminAccount(role, email) ? '/admin' : '/dashboard';
}

export async function homeForUser(supabase: SupabaseClient, userId: string) {
  const { data } = await supabase.from('users').select('role, email').eq('id', userId).single();
  return homeFor(data?.role, data?.email);
}
