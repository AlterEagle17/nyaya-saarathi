import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Creates a privileged, server-only Supabase admin client using the
 * SUPABASE_SERVICE_ROLE_KEY.
 *
 * SECURITY:
 * - Guarded by `server-only` so importing this file in any Client Component
 *   fails at build time.
 * - Bypasses Row Level Security (RLS); use only for trusted administrative
 *   operations on the server.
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
