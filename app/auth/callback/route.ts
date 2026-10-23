// app/auth/callback/route.ts — finishes email confirmation and magic-link sign-in:
// trades the one-time code for a session cookie, then sends the user to their space
import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { homeForUser } from '@/lib/auth';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  // only same-site paths, e.g. /dashboard/settings after a password reset
  const next = searchParams.get('next');
  const safeNext = next && next.startsWith('/') && !next.startsWith('//') ? next : null;

  if (code) {
    const supabase = createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error && data.user) {
      return NextResponse.redirect(`${origin}${safeNext ?? (await homeForUser(supabase, data.user.id))}`);
    }
  }

  return NextResponse.redirect(`${origin}/auth/login?error=lien`);
}
