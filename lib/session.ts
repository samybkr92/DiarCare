// lib/session.ts — the signed-in person, read once per request by the app layouts and pages
import { cache } from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { isAdminAccount } from '@/lib/admins';
import { safeGetUser } from '@/lib/auth';

export type Profile = {
  id: string;
  email: string;
  role: 'client' | 'admin' | 'partner';
  full_name: string;
  phone: string | null;
  country_residence: string;
};

export const getSession = cache(async () => {
  const supabase = createClient();
  const user = await safeGetUser(supabase);
  if (!user) redirect('/auth/login');

  const { data } = await supabase
    .from('users')
    .select('id, email, role, full_name, phone, country_residence')
    .eq('id', user.id)
    .single();

  const profile: Profile = data ?? {
    id: user.id,
    email: user.email ?? '',
    role: 'client',
    full_name: (user.user_metadata?.full_name as string) || (user.email ?? '').split('@')[0],
    phone: null,
    country_residence: 'France',
  };
  // only the two owner accounts are ever treated as admins, whatever the row says
  if (profile.role === 'admin' && !isAdminAccount(profile.role, user.email)) profile.role = 'client';
  return { supabase, user, profile };
});

export function firstName(profile: Profile) {
  return profile.full_name.trim().split(/\s+/)[0] || 'vous';
}
