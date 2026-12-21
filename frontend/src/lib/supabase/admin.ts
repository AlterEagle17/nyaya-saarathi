import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Privileged, server-only Supabase admin client using SUPABASE_SERVICE_ROLE_KEY.
 *
 * SECURITY:
 * - Protected by `server-only` so Client Component imports fail at build time.
 * - Bypasses RLS; restrict usage strictly to trusted server-side admin tasks.
 */
export function createAdminClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY."
    );
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
