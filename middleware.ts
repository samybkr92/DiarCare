// middleware.ts — Supabase auth session refresh on every request
import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { homeFor, safeGetUser } from '@/lib/auth';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request: { headers: request.headers } });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    return response;
  }

  const supabase = createServerClient(
    url,
    key,
    {
      cookies: {
        get(name: string) { return request.cookies.get(name)?.value; },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({ name, value, ...options });
          response = NextResponse.next({ request: { headers: request.headers } });
          response.cookies.set({ name, value, ...options });
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({ name, value: '', ...options });
          response = NextResponse.next({ request: { headers: request.headers } });
          response.cookies.set({ name, value: '', ...options });
        },
      },
    }
  );

  // Refresh session (bounded so an unreachable auth backend never hangs every route)
  const user = await safeGetUser(supabase);

  // already signed in: skip the sign-in and sign-up forms, and the public page, and go straight
  // to the right space — sign in once, then enter directly. "Voir le site" in the app adds ?site=1
  const { pathname, searchParams } = request.nextUrl;
  const skipsToSpace = pathname === '/auth/login' || pathname === '/auth/register' || (pathname === '/' && !searchParams.has('site'));
  if (user && skipsToSpace) {
    try {
      const { data } = await supabase.from('users').select('role, email').eq('id', user.id).single();
      const target = request.nextUrl.clone();
      target.pathname = homeFor(data?.role, data?.email);
      target.search = '';
      const redirect = NextResponse.redirect(target);
      response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
      return redirect;
    } catch {
      return response;
    }
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
};
