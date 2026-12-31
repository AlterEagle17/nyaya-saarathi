import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { extractTrustedRole } from "@/lib/auth/admin-auth";

export async function POST(request: Request) {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return NextResponse.json(
      {
        error:
          "Authentication service is not configured. Please configure Supabase environment variables.",
      },
      { status: 503 }
    );
  }

  let body: { email?: unknown; password?: unknown };
  try {
    body = (await request.json()) as { email?: unknown; password?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email address and password are required." },
      { status: 400 }
    );
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user) {
      return NextResponse.json(
        { error: "Invalid administrator credentials." },
        { status: 401 }
      );
    }

    const role = extractTrustedRole(data.user);
    if (role !== "admin") {
      // Do not allow non-admin sessions to access the Admin Portal
      await supabase.auth.signOut();
      return NextResponse.json(
        { error: "Access denied. This account does not have Administrator privileges." },
        { status: 403 }
      );
    }

    return NextResponse.json({
      ok: true,
      redirectTo: "/admin/dashboard",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to complete authentication. Please try again." },
      { status: 500 }
    );
  }
}
