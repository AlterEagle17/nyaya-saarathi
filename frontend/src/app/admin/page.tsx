import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/auth/AdminLoginForm";
import {
  getPortalHomeForRole,
  getVerifiedAdminSession,
} from "@/lib/auth/admin-auth";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getVerifiedAdminSession();

  if (session.status === "authenticated_admin") {
    redirect("/admin/dashboard");
  }

  if (session.status === "forbidden") {
    redirect(getPortalHomeForRole(session.role));
  }

  return (
    <AdminLoginForm supabaseConfigured={session.status !== "unconfigured"} />
  );
}
