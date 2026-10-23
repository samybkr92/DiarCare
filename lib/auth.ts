// lib/auth.ts — where each role lands after signing in
import type { SupabaseClient } from '@supabase/supabase-js';

export function homeForRole(role: string | null | undefined) {
  return role === 'admin' ? '/admin' : '/dashboard';
}

export async function homeForUser(supabase: SupabaseClient, userId: string) {
  const { data } = await supabase.from('users').select('role').eq('id', userId).single();
  return homeForRole(data?.role);
}
