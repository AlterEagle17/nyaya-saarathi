export interface IncomingRequestItem {
  id: string;
  title: string;
  client: string;
  summary: string;
  statusGroup:
    | "New Conversation Request"
    | "Conversation Accepted"
    | "Conversation Rejected"
    | "Awaiting Stage 2 Decision"
    | "Case Accepted"
    | "Case Rejected"
    | "Withdrawn / Expired";
  actionLabel: string;
  href: string;
}

export const ADVOCATE_INCOMING_REQUESTS: IncomingRequestItem[] = [
  {
    id: "NS-2026-0148",
    title: "Defective Home Appliance & Warranty Refusal",
    client: "Aarav Sharma",
    summary: "Approved Case Doc v1.2 • 3 Evidence Files",
    statusGroup: "New Conversation Request",
    actionLabel: "Review & Decide Stage 1",
    href: "/advocate/incoming-requests/NS-2026-0148",
  },
  {
    id: "NS-2026-0145",
    title: "Security Deposit Refund & Notice",
    client: "Aarav Sharma",
    summary: "In Conversation • Pending Stage 2 Decision",
    statusGroup: "Conversation Accepted",
    actionLabel: "Open Chat / Stage 2 Decision",
    href: "/advocate/messages",
  },
  {
    id: "NS-2026-0141",
    title: "Cheque Bounce Notice – Section 138 NI Act",
    client: "Priya Nair",
    summary: "Conversation Completed • Awaiting formal case decision",
    statusGroup: "Awaiting Stage 2 Decision",
    actionLabel: "Accept / Reject Case",
    href: "/advocate/messages",
  },
  {
    id: "CASE-2026-0089",
    title: "RERA Possession Delay Claim",
    client: "Aarav Sharma",
    summary: "Active Case Workspace Created",
    statusGroup: "Case Accepted",
    actionLabel: "Open Case Workspace",
    href: "/advocate/cases/CASE-2026-0089",
  },
];

export const ADVOCATE_ACTIVE_CASES = [
  {
    id: "CASE-2026-0089",
    title: "RERA Possession Delay Claim – Aarav Sharma",
    forum: "Karnataka RERA, Bengaluru",
    nextMilestone: "Next Hearing: 24 Dec 2026",
    evidenceNote: "Evidence: 1 Pending Review",
  },
  {
    id: "CASE-2026-0084",
    title: "Wrongful Termination & Gratuity – Kavita Rao",
    forum: "Labour Court, Bengaluru",
    nextMilestone: "Next Task: Draft Legal Notice",
    evidenceNote: "Evidence: Complete",
  },
];

export const ADVOCATE_DOCUMENTS = [
  {
    id: "adv-doc-1",
    name: "RERA_Delay_Approved_Case_v2.1.pdf",
    category: "User-Approved Case Documents",
    meta: "CASE-2026-0089 • Aarav Sharma • Version 2.1 Locked",
    actionLabel: "Open Case",
    href: "/advocate/cases/CASE-2026-0089",
  },
  {
    id: "adv-doc-2",
    name: "Builder_Delay_Email_Notice.pdf",
    category: "Client Supporting Evidence",
    meta: "CASE-2026-0089 • Pending Advocate Verification",
    actionLabel: "Verify Evidence",
    href: "/advocate/cases/CASE-2026-0089",
  },
  {
    id: "adv-doc-3",
    name: "Draft_RERA_Section18_Complaint.pdf",
    category: "Advocate Work Product",
    meta: "CASE-2026-0089 • Uploaded by Adv. Meera Deshmukh",
    actionLabel: "Open Case",
    href: "/advocate/cases/CASE-2026-0089",
  },
  {
    id: "adv-doc-4",
    name: "KSBC_Enrolment_Certificate_KAR_1842.pdf",
    category: "Bar Council Credentials",
    meta: "Submitted for Nyaya Saarathi Admin Verification",
    actionLabel: "View Status",
    href: "/advocate/professional-verification",
  },
];

export const ADVOCATE_NOTIFICATIONS = [
  {
    id: "adv-n-1",
    title: "New Stage 1 conversation request (NS-2026-0148)",
    body: "Aarav Sharma shared Approved Case Document v1.2 for Consumer Protection.",
    time: "45 mins ago",
    unread: true,
    href: "/advocate/incoming-requests/NS-2026-0148",
  },
  {
    id: "adv-n-2",
    title: "Client message in Stage 1 conversation",
    body: "Aarav Sharma replied in NS-2026-0145 (Security Deposit Refund & Notice).",
    time: "Yesterday",
    unread: true,
    href: "/advocate/messages",
  },
  {
    id: "adv-n-3",
    title: "Hearing reminder: Karnataka RERA Bench 2",
    body: "Preliminary Admission Hearing scheduled for 24 Dec 2026, 11:30 AM.",
    time: "2 days ago",
    unread: false,
    href: "/advocate/cases/CASE-2026-0089",
  },
];
