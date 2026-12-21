import { AdvocateLayout } from "@/components/layouts/AdvocateLayout";

export default function AdvocatePortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdvocateLayout>{children}</AdvocateLayout>;
}
