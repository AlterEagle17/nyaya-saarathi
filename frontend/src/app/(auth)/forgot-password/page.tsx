export default function ForgotPasswordPage() {
  return (
    <section className="space-y-2 py-6">
      <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
        Authentication • Planned Route
      </p>
      <h1 className="text-2xl font-semibold">Forgot Password</h1>
      <p className="text-sm text-[var(--muted-foreground)]">
        Under development. Password recovery will use Supabase Auth email reset flows.
      </p>
    </section>
  );
}
