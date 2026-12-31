import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST() {
  if (
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    try {
      const supabase = await createClient();
      await supabase.auth.signOut();
    } catch {
      // Proceed to clear client navigation even if signOut encounters an error
    }
  }

  return NextResponse.json({ ok: true, redirectTo: "/admin" });
}
