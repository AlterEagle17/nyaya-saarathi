import { type NextRequest, NextResponse } from "next/server";

/**
 * Next.js Middleware Foundation.
 *
 * Planned responsibilities:
 * - Refresh Supabase Auth sessions via @supabase/ssr cookies.
 * - Protect /individual, /advocate, and /admin routes once authentication
 *   and trusted role storage are configured in Supabase.
 *
 * NOTE: Production authentication and role guards are intentionally not active
 * during repository initialization.
 */
export function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
