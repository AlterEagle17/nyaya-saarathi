/**
 * Development-only demo user seed script for Nyaya Saarathi.
 *
 * Usage (from frontend/):
 *   pnpm seed:demo-users
 *
 * Security guarantees:
 * - Refuses to run when NODE_ENV === "production".
 * - Reads all URLs, keys, emails, and passwords strictly from environment variables.
 * - Uses Supabase Auth Admin API on the server only; never bundled into browser code.
 * - Does not compare passwords manually or bypass Supabase Auth.
 * - Never grants Admin privileges through public registration.
 * - Never automatically approves Advocate professional verification.
 *
 * Prerequisite:
 *   Final role database tables and RLS policies are not yet defined (see
 *   docs/database-schema.md). Until migrations exist, this script stores the
 *   demo role inside Supabase Auth `app_metadata` (server-controlled and not
 *   editable by end users). Sync with the final role table once created.
 */

import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createClient } from "@supabase/supabase-js";

type DemoRole = "individual" | "advocate" | "admin";

interface DemoAccount {
  role: DemoRole;
  email: string;
  password: string;
}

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

function createSeedAdminClient(supabaseUrl: string, serviceRoleKey: string) {
  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

async function findUserByEmail(
  supabase: ReturnType<typeof createSeedAdminClient>,
  email: string
) {
  const normalized = email.toLowerCase();
  let page = 1;
  const perPage = 100;

  while (true) {
    const { data, error } = await supabase.auth.admin.listUsers({
      page,
      perPage,
    });
    if (error) throw error;

    const match = data.users.find(
      (user) => user.email?.toLowerCase() === normalized
    );
    if (match) return match;

    if (data.users.length < perPage) return null;
    page += 1;
  }
}

async function main(): Promise<void> {
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "Refusing to run seed-demo-users.ts in production (NODE_ENV=production)."
    );
  }

  loadLocalEnv();

  const supabaseUrl = requireEnv("NEXT_PUBLIC_SUPABASE_URL");
  const serviceRoleKey = requireEnv("SUPABASE_SERVICE_ROLE_KEY");

  const accounts: DemoAccount[] = [
    {
      role: "individual",
      email: requireEnv("DEMO_INDIVIDUAL_EMAIL"),
      password: requireEnv("DEMO_INDIVIDUAL_PASSWORD"),
    },
    {
      role: "advocate",
      email: requireEnv("DEMO_ADVOCATE_EMAIL"),
      password: requireEnv("DEMO_ADVOCATE_PASSWORD"),
    },
    {
      role: "admin",
      email: requireEnv("DEMO_ADMIN_EMAIL"),
      password: requireEnv("DEMO_ADMIN_PASSWORD"),
    },
  ];

  const supabase = createSeedAdminClient(supabaseUrl, serviceRoleKey);

  for (const account of accounts) {
    const appMetadata: Record<string, unknown> = {
      role: account.role,
      seeded_demo_account: true,
    };

    if (account.role === "advocate") {
      appMetadata.verification_status = "pending";
    }

    const existing = await findUserByEmail(supabase, account.email);

    if (existing) {
      const { error } = await supabase.auth.admin.updateUserById(existing.id, {
        password: account.password,
        email_confirm: true,
        app_metadata: {
          ...existing.app_metadata,
          ...appMetadata,
        },
      });
      if (error) throw error;
      console.log(`Updated demo account [${account.role}]: ${account.email}`);
    } else {
      const { error } = await supabase.auth.admin.createUser({
        email: account.email,
        password: account.password,
        email_confirm: true,
        app_metadata: appMetadata,
      });
      if (error) throw error;
      console.log(`Created demo account [${account.role}]: ${account.email}`);
    }
  }

  console.log(
    "Demo account seeding complete. Prerequisite reminder: sync roles with your final Supabase schema once migrations are applied."
  );
}

main().catch((err: unknown) => {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`Seed failed: ${message}`);
  process.exit(1);
});
