/**
 * Private server-side Admin provisioning script for Nyaya Saarathi.
 *
 * Usage (from frontend/, with SUPABASE_SERVICE_ROLE_KEY, ADMIN_EMAIL, ADMIN_PASSWORD in env):
 *   npx tsx scripts/provision-admin.ts
 *
 * Security guarantees:
 * - Reads all credentials and keys strictly from environment variables.
 * - Never hardcodes admin credentials or exposes service-role keys to browser code.
 * - Assigns `app_metadata.role = "admin"` via Supabase Auth Admin API.
 * - Must be run manually by authorized developers; never triggered on app startup.
 */

import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createClient } from "@supabase/supabase-js";

function loadLocalEnv(): void {
  const envPath = resolve(process.cwd(), ".env.local");
  if (!existsSync(envPath)) return;

  const lines = readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    const value = line.slice(eqIndex + 1).trim();
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

async function main(): Promise<void> {
  loadLocalEnv();

  const supabaseUrl = requireEnv("NEXT_PUBLIC_SUPABASE_URL");
  const serviceRoleKey = requireEnv("SUPABASE_SERVICE_ROLE_KEY");
  const adminEmail = requireEnv("ADMIN_EMAIL").toLowerCase();
  const adminPassword = requireEnv("ADMIN_PASSWORD");

  if (adminPassword.length < 12) {
    throw new Error("ADMIN_PASSWORD must be at least 12 characters long.");
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const { data: listData, error: listError } = await supabase.auth.admin.listUsers({
    page: 1,
    perPage: 200,
  });
  if (listError) throw listError;

  const existing = listData.users.find(
    (u) => u.email?.toLowerCase() === adminEmail
  );

  if (existing) {
    const { error: updateError } = await supabase.auth.admin.updateUserById(
      existing.id,
      {
        password: adminPassword,
        email_confirm: true,
        app_metadata: {
          ...existing.app_metadata,
          role: "admin",
        },
      }
    );
    if (updateError) throw updateError;
    console.log(`Updated existing Admin account: ${adminEmail}`);
    return;
  }

  const { error: createError } = await supabase.auth.admin.createUser({
    email: adminEmail,
    password: adminPassword,
    email_confirm: true,
    app_metadata: {
      role: "admin",
    },
  });
  if (createError) throw createError;

  console.log(`Provisioned new Admin account: ${adminEmail}`);
}

main().catch((err) => {
  console.error("Admin provisioning failed:", err instanceof Error ? err.message : err);
  process.exit(1);
});
