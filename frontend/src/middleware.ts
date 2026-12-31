import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

/**
 * Next.js Middleware:
 * - Refreshes Supabase Auth sessions via @supabase/ssr cookies.
 * - Forwards `x-pathname` to Server Components for layout route awareness.
 * - Enforces edge/middleware protection on protected `/admin/*` sub-routes
 *   (complemented by independent server-side checks in `src/app/admin/layout.tsx`).
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname);

  let response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    if (pathname.startsWith("/admin/")) {
      const hasDemoPreview = request.cookies.get("ns_admin_demo")?.value === "1";
      if (!hasDemoPreview) {
        return NextResponse.redirect(new URL("/admin", request.url));
      }
    }
    return response;
  }

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(
        cookiesToSet: { name: string; value: string; options: CookieOptions }[]
      ) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        response = NextResponse.next({
          request: { headers: requestHeaders },
        });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isProtectedAdminSubRoute = pathname.startsWith("/admin/");
  if (isProtectedAdminSubRoute) {
    if (!user) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    const role =
      typeof user.app_metadata?.role === "string"
        ? user.app_metadata.role
        : null;
    if (role !== "admin") {
      const target =
        role === "advocate"
          ? "/advocate/dashboard"
          : role === "individual"
          ? "/individual/dashboard"
          : "/admin";
      return NextResponse.redirect(new URL(target, request.url));
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
