// src/lib/supabase/server.ts
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextResponse, type NextRequest } from 'next/server';

// Issue 1: The method was called from a Server Component.
// This can be ignored if you have middleware refreshing
// user sessions.

export async function createClient(request?: NextRequest) {
  const cookieStore = cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        async get(name: string) {
          return (await cookieStore).get(name)?.value;
        },
        async set(name: string, value: string, options: CookieOptions) {
          if (request) {
            request.cookies.set({ name, value, ...options });
          }
          try {
            (await cookieStore).set({ name, value, ...options });
          } catch {
            // The `set` method -> // Issue 1
          }
        },
        async remove(name: string, options: CookieOptions) {
          if (request) {
            request.cookies.set({ name, value: '', ...options });
          }
          try {
            (await cookieStore).set({ name, value: '', ...options });
          } catch {
            // The `remove` method -> // Issue 1
          }
        },
      },
    }
  );
  return supabase;
}