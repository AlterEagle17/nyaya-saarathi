"use client";

import {
  type AiConversation,
  type AiDraft,
  buildDraftFromConversation,
  formatCurrentTime,
  loadAiConversations,
  saveAiConversations,
} from "./ai-workflow-store";

/* -------------------------------------------------------------------------- */
/* 1. Case Folders, Case Documents & Proofs (Pages 09–12)                     */
/* -------------------------------------------------------------------------- */

export interface PortalCaseDocument {
  id: string;
  folderId: string;
  fileName: string;
  title: string;
  category: string;
  version: string;
  status: "User-Approved" | "User-Approved (Demo)";
  createdDate: string;
  updatedDate: string;
  preparedBy: string;
  parties: string;
  facts: string;
  chronology: string[];
  relief: string;
  proofNames: string[];
}

export interface PortalProofFile {
  id: string;
  folderId: string;
  fileName: string;
  category: string;
  format: "JPG" | "PNG" | "PDF";
  sizeLabel: string;
  uploadedDate: string;
  status: "Relevant" | "More Info Needed" | "Demo Preview";
  aiSummary: string;
}

export interface PortalCaseFolder {
  id: string;
  code: string;
  title: string;
  category: string;
  lastUpdated: string;
  conversationId?: string;
  documents: PortalCaseDocument[];
  proofs: PortalProofFile[];
}

export const CASE_FOLDERS_STORE_KEY = "ns_portal_case_folders_v1";

export const DEFAULT_CASE_FOLDERS: PortalCaseFolder[] = [
  {
    id: "CASE-001",
    code: "CASE-001",
    title: "Consumer Complaint — Case 001",
    category: "Consumer Protection",
    lastUpdated: "18 Dec 2026",
    documents: [
      {
        id: "doc-case-001",
        folderId: "CASE-001",
        fileName: "Consumer_Complaint_Case_001_Final.pdf",
        title:
          "Consumer Complaint — Defective Washing Machine & Deficiency in Service",
        category: "Consumer Protection",
        version: "Version 1",
        status: "User-Approved",
        createdDate: "18 Dec 2026",
        updatedDate: "18 Dec 2026",
        preparedBy: "Aarav Sharma (Demo)",
        parties:
          "Complainant: Aarav Sharma, Kothrud, Pune • Opposite Party 1: Apex Electronics Pvt. Ltd. • Opposite Party 2: WashPro India Appliances",
        facts:
          "On 10 October 2026, the Complainant purchased a WashPro front-load washing machine from Opposite Party 1 for ₹38,500 under a 2-year manufacturer warranty. Within two weeks, the machine ceased spinning. Two technician visits failed to resolve the defect, and follow-up emails after 28 October 2026 went unanswered.",
        chronology: [
          "10 Oct 2026: Purchased WashPro washing machine for ₹38,500 (Invoice attached).",
          "24 Oct 2026: Drum spinning failure occurred; service complaint logged.",
          "28 Oct – 12 Nov 2026: Two technician visits without resolution; follow-up emails unanswered.",
        ],
        relief:
          "Full refund of ₹38,500 or replacement with a defect-free unit, plus reasonable compensation for deficiency in service.",
        proofNames: [
          "Appliance_Warranty_Invoice.jpg",
          "Service_Centre_Email_Thread.pdf",
        ],
      },
    ],
    proofs: [
      {
        id: "proof-001-1",
        folderId: "CASE-001",
        fileName: "Appliance_Warranty_Invoice.jpg",
        category: "Purchase Invoice",
        format: "JPG",
        sizeLabel: "1.4 MB",
        uploadedDate: "18 Dec 2026",
        status: "Relevant",
        aiSummary:
          "Illustrative summary: Legible retail invoice matching ₹38,500 purchase on 10 Oct 2026 and 2-year warranty terms.",
      },
      {
        id: "proof-001-2",
        folderId: "CASE-001",
        fileName: "Service_Centre_Email_Thread.pdf",
        category: "Correspondence",
        format: "PDF",
        sizeLabel: "640 KB",
        uploadedDate: "18 Dec 2026",
        status: "More Info Needed",
        aiSummary:
          "Illustrative summary: Shows written escalation emails; service job sheet numbers are not present in this thread.",
      },
    ],
  },
  {
    id: "CASE-002",
    code: "CASE-002",
    title: "Rental Deposit Recovery",
    category: "Tenancy & Lease",
    lastUpdated: "12 Dec 2026",
    documents: [
      {
        id: "doc-case-002",
        folderId: "CASE-002",
        fileName: "Rental_Deposit_Case_002_Final.pdf",
        title: "Rental Security Deposit Recovery — Kothrud Flat 402",
        category: "Tenancy & Lease",
        version: "Version 1",
        status: "User-Approved",
        createdDate: "12 Dec 2026",
        updatedDate: "12 Dec 2026",
        preparedBy: "Aarav Sharma (Demo)",
        parties:
          "Complainant: Aarav Sharma • Opposite Party: Residential Landlord, Kothrud, Pune",
        facts:
          "Security deposit of ₹45,000 has not been refunded 30 days after peaceful handover of keys on 30 November 2026 despite Clause 4 requiring refund within 15 days.",
        chronology: [
          "01 Jan 2025: Leave & License Agreement executed with ₹45,000 deposit.",
          "30 Nov 2026: Keys handed over and final electricity bill settled.",
          "12 Dec 2026: Formal deposit recovery request prepared.",
        ],
        relief: "Refund of ₹45,000 security deposit with applicable interest.",
        proofNames: ["Rental_Agreement_2025.pdf", "Electricity_Bill_Receipt.pdf"],
      },
    ],
    proofs: [
      {
        id: "proof-002-1",
        folderId: "CASE-002",
        fileName: "Rental_Agreement_2025.pdf",
        category: "Agreement",
        format: "PDF",
        sizeLabel: "1.2 MB",
        uploadedDate: "12 Dec 2026",
        status: "Relevant",
        aiSummary:
          "Illustrative summary: Clause 4 specifies 15-day security deposit refund timeline upon key handover.",
      },
      {
        id: "proof-002-2",
        folderId: "CASE-002",
        fileName: "Electricity_Bill_Receipt.pdf",
        category: "Payment Receipt",
        format: "PDF",
        sizeLabel: "320 KB",
        uploadedDate: "12 Dec 2026",
        status: "Relevant",
        aiSummary:
          "Illustrative summary: Final utility settlement receipt dated 30 Nov 2026.",
      },
    ],
  },
  {
    id: "CASE-003",
    code: "CASE-003",
    title: "Ancestral Land Partition",
    category: "Property Law",
    lastUpdated: "08 Dec 2026",
    documents: [
      {
        id: "doc-case-003",
        folderId: "CASE-003",
        fileName: "Ancestral_Land_Partition_Case_003_Final.pdf",
        title: "Ancestral Land Partition Consultation Summary",
        category: "Property Law",
        version: "Version 1",
        status: "User-Approved",
        createdDate: "08 Dec 2026",
        updatedDate: "08 Dec 2026",
        preparedBy: "Aarav Sharma (Demo)",
        parties:
          "Applicant: Aarav Sharma • Co-sharers: Family Partition Matter",
        facts:
          "Requesting legal consultation on partition and mutation records for ancestral agricultural property.",
        chronology: [
          "08 Dec 2026: Case summary approved and shared with Adv. Rajesh Kulkarni.",
        ],
        relief: "Legal notice and partition consultation.",
        proofNames: ["Property_Extract_7_12.pdf"],
      },
    ],
    proofs: [
      {
        id: "proof-003-1",
        folderId: "CASE-003",
        fileName: "Property_Extract_7_12.pdf",
        category: "Land Record",
        format: "PDF",
        sizeLabel: "980 KB",
        uploadedDate: "08 Dec 2026",
        status: "Relevant",
        aiSummary:
          "Illustrative summary: Land extract showing co-ownership entries.",
      },
    ],
  },
];

export function loadPersistedCaseFolders(): PortalCaseFolder[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CASE_FOLDERS_STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed)) {
        return parsed as PortalCaseFolder[];
      }
    }
  } catch {
    // Ignore storage errors
  }
  return [];
}

export function savePersistedCaseFolders(folders: PortalCaseFolder[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CASE_FOLDERS_STORE_KEY, JSON.stringify(folders));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

function getNextCaseId(existingFolders: PortalCaseFolder[]): string {
  const aiConvs = loadAiConversations();
  let maxNum = 0;
  const checkCode = (code?: string) => {
    if (!code) return;
    const match = /^CASE-(\d+)$/i.exec(code.trim());
    if (match?.[1]) {
      const num = Number.parseInt(match[1], 10);
      if (Number.isFinite(num) && num > maxNum) maxNum = num;
    }
  };
  for (const f of existingFolders) {
    checkCode(f.code);
    checkCode(f.id);
  }
  for (const c of aiConvs) {
    checkCode(c.caseId);
    checkCode(c.folderId);
  }
  return `CASE-${String(maxNum + 1).padStart(3, "0")}`;
}

function buildFolderFromConversation(
  c: AiConversation,
  caseId: string,
  draftOverride?: AiDraft
): PortalCaseFolder {
  const draft = draftOverride ?? buildDraftFromConversation(c);
  const nowLabel = c.timestamp || formatCurrentTime();
  const displayTitle = draft.title.startsWith(caseId)
    ? draft.title
    : `${caseId} – ${draft.title}`;

  return {
    id: caseId,
    code: caseId,
    title: displayTitle,
    category: draft.category,
    lastUpdated: nowLabel,
    conversationId: c.id,
    documents: [
      {
        id: `doc-${caseId.toLowerCase()}`,
        folderId: caseId,
        fileName: `${caseId}_${draft.title
          .replace(/[^a-zA-Z0-9]+/g, "_")
          .slice(0, 32)}_Approved.pdf`,
        title: draft.title,
        category: draft.category,
        version: "Version 1",
        status: "User-Approved (Demo)",
        createdDate: nowLabel,
        updatedDate: nowLabel,
        preparedBy: "Aarav Sharma (Demo)",
        parties: draft.parties,
        facts: draft.facts,
        chronology: draft.timeline.split("\n").filter(Boolean),
        relief: draft.relief,
        proofNames: c.files,
      },
    ],
    proofs: c.files.map((fn, pIdx) => {
      const upper = fn.toLowerCase();
      const format: "JPG" | "PNG" | "PDF" = upper.endsWith(".png")
        ? "PNG"
        : upper.endsWith(".jpg") || upper.endsWith(".jpeg")
        ? "JPG"
        : "PDF";
      return {
        id: `proof-${caseId.toLowerCase()}-${pIdx + 1}`,
        folderId: caseId,
        fileName: fn,
        category: "Uploaded Proof",
        format,
        sizeLabel: "Demo File",
        uploadedDate: nowLabel,
        status: "Demo Preview",
        aiSummary:
          "Illustrative summary: Attached during AI consultation and preserved separately from the approved Case Document.",
      };
    }),
  };
}

export function approveCaseAndCreateFolder(
  conversation: AiConversation,
  draftOverride?: AiDraft
): {
  caseId: string;
  folder: PortalCaseFolder;
  updatedConversation: AiConversation;
} {
  const persisted = loadPersistedCaseFolders();
  const existingByConv = persisted.find(
    (f) =>
      f.conversationId === conversation.id ||
      (conversation.caseId && f.id === conversation.caseId)
  );
  const caseId =
    existingByConv?.code ??
    conversation.caseId ??
    getNextCaseId([...persisted, ...DEFAULT_CASE_FOLDERS]);

  const draft = draftOverride ?? buildDraftFromConversation(conversation);
  const nowLabel = formatCurrentTime();
  const updatedConversation: AiConversation = {
    ...conversation,
    title: draft.title || conversation.title,
    draft,
    approved: true,
    stage: "Approved",
    caseId,
    folderId: caseId,
    timestamp: nowLabel,
  };

  const folder = buildFolderFromConversation(updatedConversation, caseId, draft);
  const nextPersisted = [
    folder,
    ...persisted.filter(
      (f) => f.id !== caseId && f.conversationId !== conversation.id
    ),
  ];
  savePersistedCaseFolders(nextPersisted);

  const allConvs = loadAiConversations();
  const nextConvs = allConvs.map((item) =>
    item.id === conversation.id ? updatedConversation : item
  );
  saveAiConversations(nextConvs);

  return { caseId, folder, updatedConversation };
}

export function getMergedCaseFolders(): PortalCaseFolder[] {
  const persisted = loadPersistedCaseFolders();
  const aiConvs: AiConversation[] = loadAiConversations();

  const seenIds = new Set<string>();
  const seenConvIds = new Set<string>();
  const result: PortalCaseFolder[] = [];

  for (const f of persisted) {
    if (!seenIds.has(f.id)) {
      seenIds.add(f.id);
      if (f.conversationId) seenConvIds.add(f.conversationId);
      result.push(f);
    }
  }

  for (const c of aiConvs) {
    if (!c.approved || c.id === "conv-3") continue;
    if (seenConvIds.has(c.id)) continue;
    if (c.caseId && seenIds.has(c.caseId)) continue;
    const caseId = c.caseId ?? getNextCaseId([...result, ...DEFAULT_CASE_FOLDERS]);
    const folder = buildFolderFromConversation(c, caseId);
    seenIds.add(folder.id);
    seenConvIds.add(c.id);
    result.push(folder);
  }

  for (const f of DEFAULT_CASE_FOLDERS) {
    if (!seenIds.has(f.id)) {
      seenIds.add(f.id);
      result.push(f);
    }
  }

  return result;
}

export function getApprovedCaseFolders(): PortalCaseFolder[] {
  return getMergedCaseFolders().filter((folder) =>
    folder.documents.some(
      (doc) =>
        doc.status === "User-Approved" || doc.status === "User-Approved (Demo)"
    )
  );
}

export function linkRequestToConversation(
  conversationId: string | undefined,
  requestId: string
): void {
  if (!conversationId) return;
  const allConvs = loadAiConversations();
  const updated = allConvs.map((c) =>
    c.id === conversationId
      ? {
          ...c,
          requestId,
          stage: "Advocate Requested",
          timestamp: formatCurrentTime(),
        }
      : c
  );
  saveAiConversations(updated);
}

/* -------------------------------------------------------------------------- */
/* 2. Legal Requests (Pages 13–14)                                            */
/* -------------------------------------------------------------------------- */

export interface PortalLegalRequest {
  id: string;
  caseName: string;
  category: string;
  folderId: string;
  docName: string;
  submissionDate: string;
  status:
    | "Draft"
    | "Submitted"
    | "Awaiting Advocate Review"
    | "Advocate Response Received"
    | "Consultation"
    | "Engagement"
    | "Active Case";
  advocateId?: string;
  advocateName: string;
  advocateCity?: string;
  advocateExp?: string;
  lastUpdated: string;
  pendingAction?: string;
  timeline: { date: string; title: string; detail: string }[];
  conversationId?: string;
}

export const REQUESTS_STORE_KEY = "ns_portal_requests_v1";

export const DEFAULT_LEGAL_REQUESTS: PortalLegalRequest[] = [
  {
    id: "REQ-2026-0155",
    caseName: "Consumer Complaint — Case 001",
    category: "Consumer Protection",
    folderId: "CASE-001",
    docName: "Consumer_Complaint_Case_001_Final.pdf",
    submissionDate: "Not submitted",
    status: "Draft",
    advocateName: "—",
    lastUpdated: "18 Dec 2026",
    pendingAction:
      "Select an advocate from Find an Advocate and confirm consent to submit.",
    timeline: [
      {
        date: "18 Dec 2026",
        title: "Case Document Prepared",
        detail: "Draft v1 ready for final approval and advocate selection.",
      },
    ],
  },
  {
    id: "REQ-2026-0148",
    caseName: "Rental Security Deposit Recovery",
    category: "Tenancy & Lease",
    folderId: "CASE-002",
    docName: "Rental_Deposit_Case_002_Final.pdf",
    submissionDate: "12 Dec 2026",
    status: "Advocate Response Received",
    advocateId: "meera-deshmukh",
    advocateName: "Adv. Meera Deshmukh",
    advocateCity: "Pune, Maharashtra",
    advocateExp: "9 yrs exp.",
    lastUpdated: "17 Dec 2026",
    conversationId: "thread-1",
    pendingAction:
      "Adv. Meera Deshmukh requested confirmation of the exact handover date and electricity bill settlement receipt before scheduling a Stage 2 consultation.",
    timeline: [
      {
        date: "17 Dec 2026",
        title: "Additional Information Requested",
        detail: "Adv. Meera Deshmukh asked for utility bill clearance proof.",
      },
      {
        date: "14 Dec 2026",
        title: "Under Review",
        detail: "Advocate opened Case Document and Rental Agreement.",
      },
      {
        date: "12 Dec 2026",
        title: "Request Sent",
        detail: "Submitted with your explicit document-sharing consent.",
      },
    ],
  },
  {
    id: "REQ-2026-0139",
    caseName: "Employment Severance Review",
    category: "Employment & Labour",
    folderId: "CASE-001",
    docName: "Employment_Severance_Draft_Final.pdf",
    submissionDate: "10 Dec 2026",
    status: "Awaiting Advocate Review",
    advocateId: "sunita-rao",
    advocateName: "Adv. Sunita Rao",
    advocateCity: "Mumbai, Maharashtra",
    advocateExp: "7 yrs exp.",
    lastUpdated: "11 Dec 2026",
    pendingAction: "Awaiting Stage 1 review from Adv. Sunita Rao.",
    timeline: [
      {
        date: "10 Dec 2026",
        title: "Request Sent",
        detail: "Submitted with explicit document-sharing consent.",
      },
    ],
  },
  {
    id: "REQ-2026-0142",
    caseName: "Ancestral Land Partition Consultation",
    category: "Property Law",
    folderId: "CASE-003",
    docName: "Ancestral_Land_Partition_Case_003_Final.pdf",
    submissionDate: "08 Dec 2026",
    status: "Active Case",
    advocateId: "rajesh-kulkarni",
    advocateName: "Adv. Rajesh Kulkarni",
    advocateCity: "Bengaluru, Karnataka",
    advocateExp: "14 yrs exp.",
    lastUpdated: "10 Dec 2026",
    conversationId: "thread-2",
    timeline: [
      {
        date: "10 Dec 2026",
        title: "Stage 2 Active Case Confirmed",
        detail: "Consultation scheduled with Adv. Rajesh Kulkarni.",
      },
      {
        date: "08 Dec 2026",
        title: "Request Sent",
        detail: "Submitted with your explicit document-sharing consent.",
      },
    ],
  },
];

export function loadLegalRequests(): PortalLegalRequest[] {
  if (typeof window === "undefined") return DEFAULT_LEGAL_REQUESTS;
  try {
    const raw = window.localStorage.getItem(REQUESTS_STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as PortalLegalRequest[];
      }
    }
  } catch {
    // Fallback
  }
  return DEFAULT_LEGAL_REQUESTS;
}

export function saveLegalRequests(list: PortalLegalRequest[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(REQUESTS_STORE_KEY, JSON.stringify(list));
  } catch {
    // Ignore
  }
}

/* -------------------------------------------------------------------------- */
/* 3. Advocates (Pages 15–16)                                                 */
/* -------------------------------------------------------------------------- */

export interface PortalAdvocate {
  id: string;
  initials: string;
  name: string;
  location: string;
  cityFilter: string;
  experienceYears: number;
  enrollment: string;
  languages: string[];
  practiceAreas: string[];
  bio: string;
  consultationModes: string;
  typicalResponse: string;
}

export const DEMO_ADVOCATES: PortalAdvocate[] = [
  {
    id: "vikramaditya-nair",
    initials: "VN",
    name: "Adv. Vikramaditya Nair",
    location: "Pune, Maharashtra",
    cityFilter: "Pune",
    experienceYears: 11,
    enrollment: "Sample Bar Council Entry (Demo)",
    languages: ["English", "Hindi", "Marathi"],
    practiceAreas: [
      "Consumer Protection",
      "Commercial Contracts",
      "E-Commerce & Warranty",
    ],
    bio: "Practicing advocate before the District Consumer Disputes Redressal Commission and Civil Courts in Pune. Focuses on helping citizens resolve consumer product defects, service deficiencies, and contractual disputes.",
    consultationModes: "Video / Phone / In-person (Pune)",
    typicalResponse: "Within 24–48 hours",
  },
  {
    id: "meera-deshmukh",
    initials: "MD",
    name: "Adv. Meera Deshmukh",
    location: "Pune, Maharashtra",
    cityFilter: "Pune",
    experienceYears: 9,
    enrollment: "Sample Bar Council Entry (Demo)",
    languages: ["English", "Marathi", "Hindi"],
    practiceAreas: [
      "Tenancy & Lease Disputes",
      "Consumer Protection",
      "Civil Disputes",
    ],
    bio: "Specializes in residential tenancy, security deposit recovery, and consumer disputes in Pune and surrounding jurisdictions.",
    consultationModes: "Video / Phone",
    typicalResponse: "Within 24 hours",
  },
  {
    id: "rajesh-kulkarni",
    initials: "RK",
    name: "Adv. Rajesh Kulkarni",
    location: "Bengaluru, Karnataka",
    cityFilter: "Bengaluru",
    experienceYears: 14,
    enrollment: "Sample Bar Council Entry (Demo)",
    languages: ["English", "Kannada", "Marathi"],
    practiceAreas: ["Property Law", "Commercial Contracts", "RERA Matters"],
    bio: "Advises on property partition, RERA delay claims, and civil litigation in Bengaluru.",
    consultationModes: "Video / In-person (Bengaluru)",
    typicalResponse: "Within 48 hours",
  },
  {
    id: "sunita-rao",
    initials: "SR",
    name: "Adv. Sunita Rao",
    location: "Mumbai, Maharashtra",
    cityFilter: "Mumbai",
    experienceYears: 7,
    enrollment: "Sample Bar Council Entry (Demo)",
    languages: ["English", "Hindi"],
    practiceAreas: [
      "Employment & Labour",
      "Commercial Contracts",
      "Consumer Protection",
    ],
    bio: "Assists individuals with employment severance reviews, notice period disputes, and workplace documentation.",
    consultationModes: "Video / Phone",
    typicalResponse: "Within 24–48 hours",
  },
];

/* -------------------------------------------------------------------------- */
/* 4. Messages & Conversations (Pages 17–18)                                  */
/* -------------------------------------------------------------------------- */

export interface PortalChatMessage {
  id: string;
  sender: "advocate" | "user";
  senderName: string;
  text: string;
  timestamp: string;
  attachment?: string;
  readLabel?: string;
}

export interface PortalMessageThread {
  id: string;
  advocateId: string;
  advocateInitials: string;
  advocateName: string;
  requestId: string;
  requestTitle: string;
  unreadCount: number;
  lastDate: string;
  messages: PortalChatMessage[];
}

export const MESSAGES_STORE_KEY = "ns_portal_messages_v1";

export const DEFAULT_MESSAGE_THREADS: PortalMessageThread[] = [
  {
    id: "thread-1",
    advocateId: "meera-deshmukh",
    advocateInitials: "MD",
    advocateName: "Adv. Meera Deshmukh",
    requestId: "REQ-2026-0148",
    requestTitle: "Rental Security Deposit Recovery",
    unreadCount: 2,
    lastDate: "Yesterday",
    messages: [
      {
        id: "m1",
        sender: "advocate",
        senderName: "Adv. Meera Deshmukh",
        text: "Thank you for sharing your Case Document and Rental Agreement. Before we proceed to a consultation, could you confirm the exact date you handed over the keys and whether the final electricity bill was settled?",
        timestamp: "17 Dec 2026, 4:15 PM",
      },
      {
        id: "m2",
        sender: "user",
        senderName: "You",
        text: "Yes, I handed over the keys on 30 November 2026 and paid the final electricity bill on the same day. I can attach the payment receipt here.",
        timestamp: "17 Dec 2026, 5:02 PM",
        readLabel: "Demo Preview",
      },
    ],
  },
  {
    id: "thread-2",
    advocateId: "rajesh-kulkarni",
    advocateInitials: "RK",
    advocateName: "Adv. Rajesh Kulkarni",
    requestId: "REQ-2026-0142",
    requestTitle: "Ancestral Land Partition Consultation",
    unreadCount: 0,
    lastDate: "10 Dec 2026",
    messages: [
      {
        id: "m3",
        sender: "advocate",
        senderName: "Adv. Rajesh Kulkarni",
        text: "Consultation confirmed for Friday at 11:00 AM IST. Please keep the 7/12 property extract handy.",
        timestamp: "10 Dec 2026, 11:30 AM",
      },
    ],
  },
];

export function loadMessageThreads(): PortalMessageThread[] {
  if (typeof window === "undefined") return DEFAULT_MESSAGE_THREADS;
  try {
    const raw = window.localStorage.getItem(MESSAGES_STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as PortalMessageThread[];
      }
    }
  } catch {
    // Fallback
  }
  return DEFAULT_MESSAGE_THREADS;
}

export function saveMessageThreads(list: PortalMessageThread[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(MESSAGES_STORE_KEY, JSON.stringify(list));
  } catch {
    // Ignore
  }
}

/* -------------------------------------------------------------------------- */
/* 5. Shared Notifications (Header + Page 19)                                 */
/* -------------------------------------------------------------------------- */

export type NotificationCategory =
  | "Document Updates"
  | "Advocate Responses"
  | "Request Updates"
  | "Messages";

export interface PortalNotificationItem {
  id: string;
  title: string;
  detail: string;
  shortDetail: string;
  timestamp: string;
  category: NotificationCategory;
  href: string;
  actionLabel: string;
  unread: boolean;
}

export const NOTIFICATIONS_STORE_KEY = "ns_portal_notifications_v1";
export const NOTIFICATIONS_EVENT = "ns-notifications-updated";

export const DEFAULT_PORTAL_NOTIFICATIONS: PortalNotificationItem[] = [
  {
    id: "n1",
    title: "AI Case Document ready for approval",
    detail:
      "Consumer Complaint — Case 001 is ready for your review and final approval.",
    shortDetail: "Consumer Complaint — Case 001 • 1 hr ago",
    timestamp: "18 Dec 2026, 09:15 AM",
    category: "Document Updates",
    href: "/individual/ai/final-approval",
    actionLabel: "Review",
    unread: true,
  },
  {
    id: "n2",
    title: "Advocate Response Received",
    detail:
      "Adv. Meera Deshmukh requested additional information on REQ-2026-0148.",
    shortDetail: "Clarification on REQ-2026-0148 • Yesterday",
    timestamp: "17 Dec 2026, 04:15 PM",
    category: "Advocate Responses",
    href: "/individual/messages/thread-1",
    actionLabel: "Reply",
    unread: true,
  },
  {
    id: "n3",
    title: "Stage 1 Review Accepted",
    detail: "Adv. Rajesh Kulkarni accepted consultation for REQ-2026-0142.",
    shortDetail: "Adv. Rajesh Kulkarni accepted REQ-2026-0142",
    timestamp: "10 Dec 2026, 11:30 AM",
    category: "Request Updates",
    href: "/individual/requests/REQ-2026-0142",
    actionLabel: "View",
    unread: false,
  },
];

export function loadPortalNotifications(): PortalNotificationItem[] {
  if (typeof window === "undefined") return DEFAULT_PORTAL_NOTIFICATIONS;
  try {
    const raw = window.localStorage.getItem(NOTIFICATIONS_STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as PortalNotificationItem[];
      }
    }
  } catch {
    // Fallback
  }
  return DEFAULT_PORTAL_NOTIFICATIONS;
}

export function savePortalNotifications(list: PortalNotificationItem[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(NOTIFICATIONS_STORE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(NOTIFICATIONS_EVENT));
  } catch {
    // Ignore
  }
}

/* -------------------------------------------------------------------------- */
/* 6. Profile & Settings (Pages 20–21)                                        */
/* -------------------------------------------------------------------------- */

export interface IndividualProfileData {
  fullName: string;
  email: string;
  mobile: string;
  dob: string;
  gender: string;
  pinCode: string;
  address: string;
  city: string;
  state: string;
}

export const DEFAULT_INDIVIDUAL_PROFILE: IndividualProfileData = {
  fullName: "Aarav Sharma",
  email: "aarav.sharma@example.in",
  mobile: "+91 98201 44510",
  dob: "1992-06-14",
  gender: "Male",
  pinCode: "411038",
  address: "Flat 402, Sahyadri Residency, Kothrud",
  city: "Pune",
  state: "Maharashtra",
};

export interface IndividualSettingsData {
  inAppNotifications: boolean;
  emailNotifications: boolean;
  requestStatusAlerts: boolean;
  advocateResponses: boolean;
  messageAlerts: boolean;
  language: string;
  dateFormat: string;
  theme: string;
}

export const DEFAULT_INDIVIDUAL_SETTINGS: IndividualSettingsData = {
  inAppNotifications: true,
  emailNotifications: true,
  requestStatusAlerts: true,
  advocateResponses: true,
  messageAlerts: true,
  language: "English (India)",
  dateFormat: "DD MMM YYYY",
  theme: "Light Theme",
};

export const IND_DEMO_SESSION_KEY = "ns_ind_demo_session";

const IND_STORAGE_KEYS = [
  CASE_FOLDERS_STORE_KEY,
  REQUESTS_STORE_KEY,
  MESSAGES_STORE_KEY,
  "ns_portal_notifications_v1",
  "ns_portal_profile_v1",
  "ns_portal_settings_v1",
  "ns_ai_conversations_v1",
  "ns_ai_active_conv_v1",
];

export function clearIndividualDemoSession(): void {
  if (typeof window === "undefined") return;
  try {
    for (const key of IND_STORAGE_KEYS) {
      window.localStorage.removeItem(key);
    }
    window.localStorage.setItem(IND_DEMO_SESSION_KEY, "logged_out");
  } catch {
    // Ignore storage errors
  }
}

export function isIndividualDemoLoggedOut(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(IND_DEMO_SESSION_KEY) === "logged_out";
  } catch {
    return false;
  }
}

export function startIndividualDemoSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(IND_DEMO_SESSION_KEY);
  } catch {
    // Ignore storage errors
  }
}
