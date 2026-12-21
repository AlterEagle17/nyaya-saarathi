export default function LoginPage() {
  return (
    <section className="space-y-3 py-6">
      <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
        Authentication • Under Development
      </p>
      <h1 className="text-2xl font-semibold tracking-tight">Sign In</h1>
      <p className="max-w-2xl text-sm text-[var(--muted-foreground)]">
        This page is under development. Sign-in will use Supabase Auth once
        environment variables, role storage, and RLS policies are configured.
      </p>
    </section>
  );
}
