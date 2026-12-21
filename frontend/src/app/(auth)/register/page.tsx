export default function RegisterPage() {
  return (
    <section className="space-y-3 py-6">
      <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
        Authentication • Under Development
      </p>
      <h1 className="text-2xl font-semibold tracking-tight">Register</h1>
      <p className="max-w-2xl text-sm text-[var(--muted-foreground)]">
        This page is under development. Public registration will only create
        individual or unverified advocate accounts via Supabase Auth. Admin
        privileges are never granted through public registration.
      </p>
    </section>
  );
}
