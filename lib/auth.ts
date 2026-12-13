// lib/auth.ts — where each account lands after signing in
import type { SupabaseClient } from '@supabase/supabase-js';
import { isAdminAccount } from '@/lib/admins';

export function homeFor(role: string | null | undefined, email: string | null | undefined) {
  return isAdminAccount(role, email) ? '/admin' : '/dashboard';
}

export async function homeForUser(supabase: SupabaseClient, userId: string) {
  try {
    const { data } = await supabase.from('users').select('role, email').eq('id', userId).single();
    return homeFor(data?.role, data?.email);
  } catch {
    return '/dashboard';
  }
}

/** Fetch the signed-in user without letting an unreachable/stalled auth backend hang SSR or middleware. */
export async function safeGetUser(supabase: SupabaseClient, timeoutMs = 2500) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      supabase.auth.getUser().then((r) => r.data.user ?? null),
      new Promise<null>((resolve) => {
        timer = setTimeout(() => resolve(null), timeoutMs);
      }),
    ]);
  } catch {
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}
