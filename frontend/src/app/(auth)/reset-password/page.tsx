export default function ResetPasswordPage() {
  return (
    <section className="space-y-3 py-6">
      <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
        Authentication • Under Development
      </p>
      <h1 className="text-2xl font-semibold tracking-tight">Reset Password</h1>
      <p className="max-w-2xl text-sm text-[var(--muted-foreground)]">
        This page is under development. Users arriving from a valid Supabase Auth
        recovery link will be able to set a new password here.
      </p>
    </section>
  );
}
