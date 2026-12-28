import { AuthNavbar } from "@/components/auth/AuthNavbar";

export default function AuthRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen lg:h-dvh lg:overflow-hidden flex flex-col bg-ivory text-ink antialiased selection:bg-lime selection:text-ink pt-16">
      <AuthNavbar />

      <main className="flex-1 min-h-0 flex flex-col items-center justify-center px-5 sm:px-8 lg:px-10 py-4 lg:py-5 overflow-y-auto lg:overflow-hidden">
        {children}
      </main>
    </div>
  );
}
