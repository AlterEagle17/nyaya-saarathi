import "server-only";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

export type AppRole = "individual" | "advocate" | "admin";

export type AdminSessionResult =
  | { status: "authenticated_admin"; user: User }
  | { status: "forbidden"; role: string | null }
  | { status: "unauthenticated" }
  | { status: "unconfigured" };

/**
 * Extracts the trusted role strictly from server-controlled Supabase `app_metadata`.
 * Never reads `user_metadata`, cookies, URL parameters, or client-supplied values.
 */
export function extractTrustedRole(user: User | null | undefined): string | null {
  const role = user?.app_metadata?.role;
  return typeof role === "string" ? role : null;
}

/**
 * Verifies the current Supabase Auth session server-side and checks for `admin` role.
 */
export async function getVerifiedAdminSession(): Promise<AdminSessionResult> {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return { status: "unconfigured" };
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return { status: "unauthenticated" };
    }

    const role = extractTrustedRole(user);
    if (role !== "admin") {
      return { status: "forbidden", role };
    }

    return { status: "authenticated_admin", user };
  } catch {
    return { status: "unauthenticated" };
  }
}

export function getPortalHomeForRole(role: string | null): string {
  if (role === "advocate") return "/advocate/dashboard";
  if (role === "individual") return "/individual/dashboard";
  return "/get-started/login";
}
