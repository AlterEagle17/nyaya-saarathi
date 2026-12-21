export default function AdminAiMonitoringPage() {
  return (
    <section className="space-y-3 py-6">
      <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
        Admin Portal • Under Development
      </p>
      <h1 className="text-2xl font-semibold tracking-tight">AI Monitoring</h1>
      <p className="max-w-2xl text-sm text-[var(--muted-foreground)]">
        This page is under development. FastAPI AI service latency, error rates,
        and RAG/OCR pipeline metrics will be monitored here.
      </p>
    </section>
  );
}
