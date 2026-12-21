import { IndividualLayout } from "@/components/layouts/IndividualLayout";

export default function IndividualPortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <IndividualLayout>{children}</IndividualLayout>;
}
