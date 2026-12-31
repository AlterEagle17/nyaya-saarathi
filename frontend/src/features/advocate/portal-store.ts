"use client";

/* -------------------------------------------------------------------------- */
/* 1. Professional Verification (Screen 02)                                   */
/* -------------------------------------------------------------------------- */

export type VerificationStatusKey =
  | "verified"
  | "under_review"
  | "action_required"
  | "not_submitted"
  | "rejected";

export interface VerificationDocumentItem {
  id: string;
  label: string;
  description?: string;
  required: boolean;
  fileName: string;
  fileType?: string;
  fileSize?: string;
  fileUrl?: string;
  mimeType?: string;
  uploadedDate: string;
  status: "Verified (Demo)" | "Pending Review" | "Action Required" | "Not Uploaded";
}

export interface VerificationCorrectionRequest {
  message: string;
  affectedFields: string[];
  affectedDocIds: string[];
  requestedAt: string;
}

export interface VerificationCorrectionHistoryItem {
  timestamp: string;
  summary: string;
}

export interface VerificationState {
  status: VerificationStatusKey;
  currentStep?: 1 | 2 | 3 | 4;
  applicationRef?: string;
  submittedDate?: string;
  correctionRequest?: VerificationCorrectionRequest | null;
  correctionHistory?: VerificationCorrectionHistoryItem[];
  // Personal Details
  fullName: string;
  email: string;
  mobile: string;
  dateOfBirth: string;
  residentialAddress: string;
  // Professional Credentials
  enrolmentNo: string;
  barCouncil: string;
  enrolmentYear: string;
  enrolmentDate: string;
  barAssociation: string;
  placeOfPractice: string;
  yearsOfExperience: string;
  areasOfSpecialization: string;
  chamberAddress: string;
  bio: string;
  digitalSignature: string;
  aibeStatus: string;
  documents: VerificationDocumentItem[];
}

export const ADV_VERIFICATION_KEY = "ns_adv_verification_v2";

export const DEFAULT_VERIFICATION_STATE: VerificationState = {
  status: "not_submitted",
  currentStep: 1,
  applicationRef: "",
  submittedDate: "",
  correctionRequest: null,
  correctionHistory: [],
  fullName: "",
  email: "",
  mobile: "",
  dateOfBirth: "",
  residentialAddress: "",
  enrolmentNo: "",
  barCouncil: "",
  enrolmentYear: "",
  enrolmentDate: "",
  barAssociation: "",
  placeOfPractice: "",
  yearsOfExperience: "",
  areasOfSpecialization: "",
  chamberAddress: "",
  bio: "",
  digitalSignature: "",
  aibeStatus: "",
  documents: [
    {
      id: "v-photo",
      label: "Professional Photograph",
      description:
        "Recent passport-size photograph in formal advocate attire (JPG, PNG, WEBP).",
      required: true,
      fileName: "",
      uploadedDate: "—",
      status: "Not Uploaded",
    },
    {
      id: "v-llb",
      label: "LL.B. Graduation Certificate",
      description:
        "Recognized law degree / provisional degree certificate from a BCI-approved university (PDF, JPG, PNG).",
      required: true,
      fileName: "",
      uploadedDate: "—",
      status: "Not Uploaded",
    },
    {
      id: "v-enrolment",
      label: "State Bar Council Enrolment Certificate",
      description:
        "Mandatory State Bar Council enrolment certificate clearly showing enrolment number and official seal (PDF, JPG, PNG).",
      required: true,
      fileName: "",
      uploadedDate: "—",
      status: "Not Uploaded",
    },
    {
      id: "v-id",
      label: "Government-issued ID Proof",
      description:
        "Aadhaar, Passport, PAN, or Bar Council ID card for identity verification (PDF, JPG, PNG).",
      required: true,
      fileName: "",
      uploadedDate: "—",
      status: "Not Uploaded",
    },
    {
      id: "v-cop",
      label: "AIBE Certificate / Certificate of Practice (CoP)",
      description:
        "All India Bar Examination pass certificate or Certificate of Practice, as applicable (PDF, JPG, PNG).",
      required: false,
      fileName: "",
      uploadedDate: "—",
      status: "Not Uploaded",
    },
    {
      id: "v-bci",
      label: "BCI-related Verification Documents",
      description:
        "Additional Bar Council of India verification or transfer/renewal correspondence, where applicable (PDF, JPG, PNG).",
      required: false,
      fileName: "",
      uploadedDate: "—",
      status: "Not Uploaded",
    },
  ],
};

export function loadVerificationState(): VerificationState {
  if (typeof window === "undefined") return DEFAULT_VERIFICATION_STATE;
  try {
    const raw = window.localStorage.getItem(ADV_VERIFICATION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<VerificationState>;
      const existingDocs = Array.isArray(parsed.documents) ? parsed.documents : [];
      const mergedDocs: VerificationDocumentItem[] = DEFAULT_VERIFICATION_STATE.documents.map(
        (defDoc) => {
          const match = existingDocs.find((d) => d.id === defDoc.id);
          if (!match) return defDoc;
          return {
            ...defDoc,
            ...match,
            // Ensure required flag & description stay accurate
            required: defDoc.required,
            description: defDoc.description,
          };
        }
      );
      return {
        ...DEFAULT_VERIFICATION_STATE,
        ...parsed,
        documents: mergedDocs,
      };
    }
  } catch {
    // Fallback
  }
  return DEFAULT_VERIFICATION_STATE;
}

export function saveVerificationState(state: VerificationState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ADV_VERIFICATION_KEY, JSON.stringify(state));
  } catch {
    // Ignore
  }
}

/* -------------------------------------------------------------------------- */
/* 2. Incoming Requests (Screens 03 & 04)                                     */
/* -------------------------------------------------------------------------- */

export type AdvocateRequestStatus =
  | "New Conversation Request"
  | "Conversation Accepted (Stage 1)"
  | "Conversation Declined (Stage 1)"
  | "Case Accepted (Stage 2)"
  | "Case Declined (Stage 2)";

export interface AdvocateRequestItem {
  id: string;
  title: string;
  clientName: string;
  clientCity: string;
  category: string;
  submittedDate: string;
  docTitle: string;
  docVersion: string;
  docUrl?: string;
  evidenceCount: number;
  evidenceFiles: string[];
  evidenceUrls?: Record<string, string>;
  summary: string;
  status: AdvocateRequestStatus;
  conversationId?: string;
  caseId?: string;
}

export const ADV_REQUESTS_KEY = "ns_adv_requests_v1";

export const DEFAULT_ADVOCATE_REQUESTS: AdvocateRequestItem[] = [
  {
    id: "NS-2026-0148",
    title: "Defective Home Appliance & Warranty Refusal",
    clientName: "Priya Nair",
    clientCity: "Chennai, Tamil Nadu",
    category: "Consumer Protection",
    submittedDate: "18 Dec 2026",
    docTitle: "Consumer_Complaint_Case_001_Final.pdf",
    docVersion: "Approved Doc v1.2",
    evidenceCount: 3,
    evidenceFiles: [
      "Appliance_Warranty_Invoice.jpg",
      "Service_Centre_Email_Thread.pdf",
      "UPI_Payment_Receipt.png",
    ],
    summary:
      "Client purchased a front-load washing machine for ₹38,500 under a 2-year warranty. Defect remained unresolved after two technician visits; seeking refund or replacement.",
    status: "New Conversation Request",
  },
  {
    id: "NS-2026-0145",
    title: "Security Deposit Refund & Notice",
    clientName: "Vikram Mehta",
    clientCity: "Pune, Maharashtra",
    category: "Tenancy & Lease",
    submittedDate: "12 Dec 2026",
    docTitle: "Rental_Deposit_Case_002_Final.pdf",
    docVersion: "Approved Doc v1.0",
    evidenceCount: 2,
    evidenceFiles: ["Rental_Agreement_2025.pdf", "Electricity_Bill_Receipt.pdf"],
    summary:
      "Residential landlord has not refunded ₹45,000 security deposit 30 days after key handover. Stage 1 conversation accepted; awaiting formal Stage 2 case decision.",
    status: "Conversation Accepted (Stage 1)",
    conversationId: "NS-2026-0145",
  },
  {
    id: "NS-2026-0136",
    title: "Unpaid Freelance Retainer Recovery",
    clientName: "Ananya Iyer",
    clientCity: "Bengaluru, Karnataka",
    category: "Commercial & Civil",
    submittedDate: "10 Dec 2026",
    docTitle: "Freelance_Retainer_Recovery_v1.pdf",
    docVersion: "Approved Doc v1.0",
    evidenceCount: 2,
    evidenceFiles: ["Signed_Consulting_SOW.pdf", "Unpaid_Invoices_Oct_Nov.pdf"],
    summary:
      "Client seeks legal notice for ₹1,20,000 unpaid consulting retainer overdue by 60 days.",
    status: "New Conversation Request",
  },
  {
    id: "NS-2026-0142",
    title: "Commercial Lease Lock-In Dispute",
    clientName: "Arjun Malhotra",
    clientCity: "New Delhi, Delhi",
    category: "Commercial & Civil",
    submittedDate: "16 Dec 2026",
    docTitle: "Commercial_Lease_LockIn_v1.1.pdf",
    docVersion: "Approved Doc v1.1",
    evidenceCount: 2,
    evidenceFiles: ["Registered_Lease_Deed_2025.pdf", "Termination_Notice_Email.pdf"],
    summary:
      "Lessor demanding 14 months balance rent after early exit due to unaddressed structural seepage. Stage 1 conversation active.",
    status: "Conversation Accepted (Stage 1)",
    conversationId: "NS-2026-0142",
  },
  {
    id: "NS-2026-0139",
    title: "Hospital Insurance Claim Repudiation",
    clientName: "Sneha Kulkarni",
    clientCity: "Pune, Maharashtra",
    category: "Consumer Protection",
    submittedDate: "14 Dec 2026",
    docTitle: "Health_Claim_Repudiation_v1.0.pdf",
    docVersion: "Approved Doc v1.0",
    evidenceCount: 2,
    evidenceFiles: ["Discharge_Summary_Nov2026.pdf", "Insurer_Rejection_Letter.pdf"],
    summary:
      "Mediclaim of ₹3,40,000 repudiated citing non-disclosure of pre-existing condition despite 5-year continuous policy renewal.",
    status: "Conversation Accepted (Stage 1)",
    conversationId: "NS-2026-0139",
  },
  {
    id: "NS-2026-0134",
    title: "Builder Cancellation & Earnest Money Refund",
    clientName: "Devendra Singh",
    clientCity: "Noida, Uttar Pradesh",
    category: "Property & RERA",
    submittedDate: "09 Dec 2026",
    docTitle: "Allotment_Cancellation_Refund_v1.0.pdf",
    docVersion: "Approved Doc v1.0",
    evidenceCount: 2,
    evidenceFiles: ["Allotment_Letter_2024.pdf", "Booking_RTGS_Receipt.pdf"],
    summary:
      "Developer forfeited ₹5,00,000 booking amount after failing to obtain building plan sanction within 9 months.",
    status: "Conversation Accepted (Stage 1)",
    conversationId: "NS-2026-0134",
  },
];

const DEMO_STAGE1_SEED_IDS = new Set([
  "NS-2026-0142",
  "NS-2026-0139",
  "NS-2026-0134",
]);

export function loadAdvocateRequests(): AdvocateRequestItem[] {
  if (typeof window === "undefined") return DEFAULT_ADVOCATE_REQUESTS;
  try {
    const raw = window.localStorage.getItem(ADV_REQUESTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed) && parsed.length > 0) {
        const list = parsed as AdvocateRequestItem[];
        const existingIds = new Set(list.map((r) => r.id));
        const missingDemoSeeds = DEFAULT_ADVOCATE_REQUESTS.filter(
          (r) => DEMO_STAGE1_SEED_IDS.has(r.id) && !existingIds.has(r.id)
        );
        return missingDemoSeeds.length > 0 ? [...list, ...missingDemoSeeds] : list;
      }
    }
  } catch {
    // Fallback
  }
  return DEFAULT_ADVOCATE_REQUESTS;
}

export function saveAdvocateRequests(list: AdvocateRequestItem[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ADV_REQUESTS_KEY, JSON.stringify(list));
  } catch {
    // Ignore
  }
}

/* -------------------------------------------------------------------------- */
/* 3. Messages (Screens 05 & 06)                                              */
/* -------------------------------------------------------------------------- */

export interface AdvocateChatMessage {
  id: string;
  sender: "client" | "advocate";
  senderName: string;
  text: string;
  timestamp: string;
  attachment?: string;
}

export interface AdvocateMessageThread {
  id: string;
  clientName: string;
  clientInitials: string;
  stageLabel: "Stage 1 Conversation" | "Stage 2 Active Case";
  relatedId: string;
  relatedTitle: string;
  unreadCount: number;
  lastUpdated: string;
  messages: AdvocateChatMessage[];
}

export const ADV_MESSAGES_KEY = "ns_adv_messages_v1";

export const DEFAULT_ADVOCATE_THREADS: AdvocateMessageThread[] = [
  {
    id: "NS-2026-0145",
    clientName: "Vikram Mehta",
    clientInitials: "VM",
    stageLabel: "Stage 1 Conversation",
    relatedId: "NS-2026-0145",
    relatedTitle: "Security Deposit Refund & Notice",
    unreadCount: 2,
    lastUpdated: "Yesterday",
    messages: [
      {
        id: "am-1",
        sender: "advocate",
        senderName: "You",
        text: "Thank you for sharing your Case Document. Could you confirm the exact handover date and share the final electricity bill receipt?",
        timestamp: "17 Dec 2026, 4:15 PM",
      },
      {
        id: "am-2",
        sender: "client",
        senderName: "Vikram Mehta",
        text: "Yes, I handed over the keys on 30 November 2026 and settled the final electricity bill on the same day.",
        timestamp: "17 Dec 2026, 5:02 PM",
        attachment: "Electricity_Bill_Receipt.pdf",
      },
    ],
  },
  {
    id: "CASE-2026-0089",
    clientName: "Rohan Kulkarni",
    clientInitials: "RK",
    stageLabel: "Stage 2 Active Case",
    relatedId: "CASE-2026-0089",
    relatedTitle: "RERA Possession Delay Claim",
    unreadCount: 1,
    lastUpdated: "18 Dec 2026",
    messages: [
      {
        id: "am-3",
        sender: "client",
        senderName: "Rohan Kulkarni",
        text: "I have uploaded the latest bank disbursement statement for the 28 December TNRERA admission hearing.",
        timestamp: "18 Dec 2026, 10:30 AM",
      },
    ],
  },
  {
    id: "CASE-2026-0084",
    clientName: "Kavita Rao",
    clientInitials: "KR",
    stageLabel: "Stage 2 Active Case",
    relatedId: "CASE-2026-0084",
    relatedTitle: "Wrongful Termination & Gratuity",
    unreadCount: 0,
    lastUpdated: "15 Dec 2026",
    messages: [
      {
        id: "am-4",
        sender: "advocate",
        senderName: "Adv. Meera Deshmukh",
        text: "Your formal Stage 2 case (CASE-2026-0084) has been accepted. I am reviewing your employment termination notice and 6-year gratuity calculation ahead of the 5 January Labour Court listing.",
        timestamp: "15 Dec 2026, 11:20 AM",
      },
      {
        id: "am-5",
        sender: "client",
        senderName: "Kavita Rao",
        text: "Thank you, Counsel. Please let me know if any additional salary slips or PF statements are needed.",
        timestamp: "15 Dec 2026, 2:05 PM",
      },
    ],
  },
  {
    id: "NS-2026-0142",
    clientName: "Arjun Malhotra",
    clientInitials: "AM",
    stageLabel: "Stage 1 Conversation",
    relatedId: "NS-2026-0142",
    relatedTitle: "Commercial Lease Lock-In Dispute",
    unreadCount: 1,
    lastUpdated: "Today, 9:40 AM",
    messages: [
      {
        id: "am-6",
        sender: "advocate",
        senderName: "Adv. Meera Deshmukh",
        text: "I have reviewed the registered lease deed. Did you issue written complaints about the seepage before serving the exit notice?",
        timestamp: "Today, 9:10 AM",
      },
      {
        id: "am-7",
        sender: "client",
        senderName: "Arjun Malhotra",
        text: "Yes, I sent three emails with photos to the facility team between August and October 2026.",
        timestamp: "Today, 9:40 AM",
        attachment: "Termination_Notice_Email.pdf",
      },
    ],
  },
  {
    id: "NS-2026-0139",
    clientName: "Sneha Kulkarni",
    clientInitials: "SK",
    stageLabel: "Stage 1 Conversation",
    relatedId: "NS-2026-0139",
    relatedTitle: "Hospital Insurance Claim Repudiation",
    unreadCount: 0,
    lastUpdated: "16 Dec 2026",
    messages: [
      {
        id: "am-8",
        sender: "client",
        senderName: "Sneha Kulkarni",
        text: "Attached is the insurer's repudiation letter and hospital discharge summary for your pre-engagement review.",
        timestamp: "16 Dec 2026, 3:20 PM",
        attachment: "Insurer_Rejection_Letter.pdf",
      },
    ],
  },
  {
    id: "NS-2026-0134",
    clientName: "Devendra Singh",
    clientInitials: "DS",
    stageLabel: "Stage 1 Conversation",
    relatedId: "NS-2026-0134",
    relatedTitle: "Builder Cancellation & Earnest Money Refund",
    unreadCount: 0,
    lastUpdated: "14 Dec 2026",
    messages: [
      {
        id: "am-9",
        sender: "advocate",
        senderName: "Adv. Meera Deshmukh",
        text: "Please confirm whether the builder's brochure or allotment letter specifies a timeline for plan sanction.",
        timestamp: "14 Dec 2026, 11:05 AM",
      },
      {
        id: "am-10",
        sender: "client",
        senderName: "Devendra Singh",
        text: "Clause 4 of the allotment letter commits to sanction approval within 6 months of booking.",
        timestamp: "14 Dec 2026, 1:45 PM",
      },
    ],
  },
  {
    id: "CASE-2026-0081",
    clientName: "Neha Sharma",
    clientInitials: "NS",
    stageLabel: "Stage 2 Active Case",
    relatedId: "CASE-2026-0081",
    relatedTitle: "Cheque Dishonour Notice (Sec. 138 NI Act)",
    unreadCount: 1,
    lastUpdated: "17 Dec 2026",
    messages: [
      {
        id: "am-11",
        sender: "advocate",
        senderName: "Adv. Meera Deshmukh",
        text: "Statutory demand notice under Section 138 NI Act has been dispatched by registered post. Tracking receipt is uploaded to the case folder.",
        timestamp: "17 Dec 2026, 12:15 PM",
      },
      {
        id: "am-12",
        sender: "client",
        senderName: "Neha Sharma",
        text: "Received, thank you. Let me know once the 15-day statutory notice period concludes.",
        timestamp: "17 Dec 2026, 4:50 PM",
      },
    ],
  },
  {
    id: "CASE-2026-0077",
    clientName: "Rajeshwar Iyer",
    clientInitials: "RI",
    stageLabel: "Stage 2 Active Case",
    relatedId: "CASE-2026-0077",
    relatedTitle: "Ancestral Partition & Injunction Suit",
    unreadCount: 0,
    lastUpdated: "13 Dec 2026",
    messages: [
      {
        id: "am-13",
        sender: "client",
        senderName: "Rajeshwar Iyer",
        text: "I have collected the certified encumbrance certificate from the Sub-Registrar office for the interim injunction application.",
        timestamp: "13 Dec 2026, 10:15 AM",
      },
    ],
  },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return (
    parts
      .map((p) => p[0] ?? "")
      .join("")
      .slice(0, 2)
      .toUpperCase() || "CL"
  );
}

function reconcileThreadsWithCases(
  threads: AdvocateMessageThread[],
  cases: AdvocateCaseItem[]
): AdvocateMessageThread[] {
  const next = threads.map((t) => ({ ...t }));

  for (const c of cases) {
    if (c.status !== "Active") continue;
    const convId = c.conversationId || c.id;
    const existingIdx = next.findIndex(
      (t) => t.relatedId === c.id || t.id === convId
    );

    if (existingIdx >= 0) {
      const existing = next[existingIdx];
      if (
        existing &&
        (existing.stageLabel !== "Stage 2 Active Case" ||
          existing.relatedId !== c.id)
      ) {
        next[existingIdx] = {
          ...existing,
          stageLabel: "Stage 2 Active Case",
          relatedId: c.id,
          relatedTitle: existing.relatedTitle || c.title,
        };
      }
    } else {
      const defaultMatch = DEFAULT_ADVOCATE_THREADS.find(
        (d) => d.relatedId === c.id || d.id === convId
      );
      if (defaultMatch) {
        next.push(defaultMatch);
      } else {
        next.push({
          id: convId,
          clientName: c.clientName,
          clientInitials: getInitials(c.clientName),
          stageLabel: "Stage 2 Active Case",
          relatedId: c.id,
          relatedTitle: c.title,
          unreadCount: 0,
          lastUpdated: "Just now",
          messages: [
            {
              id: `am-init-${c.id}`,
              sender: "advocate",
              senderName: "Adv. Meera Deshmukh",
              text: `Formal Stage 2 Case Workspace opened for ${c.id} (${c.title}).`,
              timestamp: "Just now",
            },
          ],
        });
      }
    }
  }

  return next;
}

export function loadAdvocateThreads(): AdvocateMessageThread[] {
  const activeCases = loadAdvocateCases();
  if (typeof window === "undefined") {
    return reconcileThreadsWithCases(DEFAULT_ADVOCATE_THREADS, activeCases);
  }
  try {
    const raw = window.localStorage.getItem(ADV_MESSAGES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed) && parsed.length > 0) {
        const list = parsed as AdvocateMessageThread[];
        const existingIds = new Set(list.map((t) => t.id));
        const missingStage1Seeds = DEFAULT_ADVOCATE_THREADS.filter(
          (t) => DEMO_STAGE1_SEED_IDS.has(t.id) && !existingIds.has(t.id)
        );
        return reconcileThreadsWithCases(
          missingStage1Seeds.length > 0 ? [...list, ...missingStage1Seeds] : list,
          activeCases
        );
      }
    }
  } catch {
    // Fallback
  }
  return reconcileThreadsWithCases(DEFAULT_ADVOCATE_THREADS, activeCases);
}

export function saveAdvocateThreads(list: AdvocateMessageThread[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ADV_MESSAGES_KEY, JSON.stringify(list));
  } catch {
    // Ignore
  }
}

/* -------------------------------------------------------------------------- */
/* 4. Cases, Case Workspace, Viewers & AI Case Assistant (Screens 07–11)      */
/* -------------------------------------------------------------------------- */

export interface AdvocateCaseDocument {
  id: string;
  title: string;
  fileName: string;
  version: string;
  status: string;
  lockedDate: string;
  sections: { title: string; content: string; highlight?: string }[];
}

export interface AdvocateEvidenceItem {
  id: string;
  fileName: string;
  fileType: "PDF" | "Image";
  meta: string;
  status: "Verified" | "Pending Review" | "Flagged";
  exhibitLabel: string;
  previewText: string;
  clauseNote?: string;
}

export interface AdvocateCaseItem {
  id: string;
  title: string;
  clientName: string;
  forum: string;
  category: string;
  status: "Active" | "Drafting" | "Closed";
  nextHearing: string;
  summary: string;
  conversationId: string;
  documents: AdvocateCaseDocument[];
  evidence: AdvocateEvidenceItem[];
  tasks: { id: string; title: string; due: string; done: boolean }[];
  hearings: {
    id?: string;
    date: string;
    title: string;
    forum: string;
    location?: string;
    notes: string;
  }[];
}

export const ADV_CASES_KEY = "ns_adv_cases_v1";

export const DEFAULT_ADVOCATE_CASES: AdvocateCaseItem[] = [
  {
    id: "CASE-2026-0089",
    title: "RERA Possession Delay Claim",
    clientName: "Rohan Kulkarni",
    forum: "Tamil Nadu RERA",
    category: "Property & RERA",
    status: "Active",
    nextHearing: "28 Dec 2026 • 11:30 AM",
    summary:
      "Claim under Section 18(1) of RERA, 2016 for 12-month possession delay of Unit 904, Tower B against Meridian Urban Developers Pvt. Ltd.",
    conversationId: "CASE-2026-0089",
    documents: [
      {
        id: "DOC-0089-V2",
        title: "RERA_Delay_Approved_Case_v2.1.pdf",
        fileName: "RERA_Delay_Approved_Case_v2.1.pdf",
        version: "Client-Approved v2.1",
        status: "Locked 19 Dec 2026",
        lockedDate: "19 Dec 2026",
        sections: [
          {
            title: "1. Parties & Jurisdiction [Confirmed]",
            content:
              "Allottee / Complainant: Rohan Kulkarni, Velachery, Chennai – 600042. Promoter / Respondent: Meridian Urban Developers Pvt. Ltd. (TNRERA Project ID TN/29/Building/0182/2022).",
            highlight:
              "Promised handover date under Clause 11.1 was 31 December 2025. Clause 11.2 caps delay compensation at ₹5/sq.ft., which conflicts with statutory interest under Section 18(1) of RERA, 2016.",
          },
          {
            title: "2. Chronology of Payments & Delay",
            content:
              "Agreement executed 12 Mar 2023. Total consideration ₹68,00,000; ₹61,20,000 paid across 6 bank disbursements. Possession overdue since 31 Dec 2025.",
          },
          {
            title: "3. Statutory Grounds (RERA Sec 18)",
            content:
              "Allottee seeks statutory interest for every month of delay until actual handover without prejudice to contractual clauses.",
          },
          {
            title: "4. Prayer & Relief Sought",
            content:
              "Direct Promoter to hand over vacant possession with Occupancy Certificate and pay statutory delay interest under Section 18(1).",
          },
        ],
      },
    ],
    evidence: [
      {
        id: "ev-agreement",
        fileName: "Builder_Buyer_Agreement_2023.pdf",
        fileType: "PDF",
        meta: "PDF • 18 Pages",
        status: "Verified",
        exhibitLabel: "EXHIBIT A — AGREEMENT FOR SALE (Page 8 of 18)",
        previewText:
          "11.1 Possession Timeline: The Promoter agrees to deliver vacant possession of Unit 904, Tower B on or before 31 December 2025. Signed & stamped on 12 Mar 2023, Sub-Registrar Chennai South.",
        clauseNote:
          "11.2 Delay Compensation: Promoter shall pay ₹5 per sq.ft. per month beyond grace period.",
      },
      {
        id: "ev-bank",
        fileName: "Bank_Disbursement_Statement.pdf",
        fileType: "PDF",
        meta: "PDF • 4 Pages",
        status: "Pending Review",
        exhibitLabel: "EXHIBIT B — BANK DISBURSEMENT STATEMENT (Page 1 of 4)",
        previewText:
          "Shows 6 milestone transfers totaling ₹61,20,000 to Meridian Urban Developers Pvt. Ltd. between Mar 2023 and Aug 2025.",
      },
      {
        id: "ev-photo",
        fileName: "Site_Construction_Photo_Dec2026.jpg",
        fileType: "Image",
        meta: "Image • 3.2 MB",
        status: "Verified",
        exhibitLabel: "EXHIBIT C — SITE PHOTOGRAPH (Dec 2026)",
        previewText:
          "Timestamped photograph of Tower B showing incomplete external facade and pending lift shaft work as of December 2026.",
      },
    ],
    tasks: [
      {
        id: "t1",
        title: "Verify Bank Disbursement Statement Exhibit B",
        due: "26 Dec 2026",
        done: false,
      },
      {
        id: "t2",
        title: "Finalize Section 18 interest calculation annexure",
        due: "27 Dec 2026",
        done: true,
      },
    ],
    hearings: [
      {
        date: "28 Dec 2026 • 11:30 AM",
        title: "TNRERA Admission Hearing",
        forum: "Tamil Nadu RERA, Chennai",
        notes: "Carry certified copies of Builder-Buyer Agreement and receipts.",
      },
    ],
  },
  {
    id: "CASE-2026-0084",
    title: "Wrongful Termination & Gratuity",
    clientName: "Kavita Rao",
    forum: "Labour Court, Chennai",
    category: "Employment & Labour",
    status: "Active",
    nextHearing: "05 Jan 2027 • 10:30 AM",
    summary:
      "Representation regarding termination without notice pay and withheld statutory gratuity after 6 years of continuous service.",
    conversationId: "CASE-2026-0084",
    documents: [
      {
        id: "DOC-0084-V1",
        title: "Employment_Termination_Case_v1.0.pdf",
        fileName: "Employment_Termination_Case_v1.0.pdf",
        version: "Client-Approved v1.0",
        status: "Locked 15 Dec 2026",
        lockedDate: "15 Dec 2026",
        sections: [
          {
            title: "1. Parties & Employment History",
            content:
              "Claimant: Kavita Rao (6 years continuous service). Respondent: Horizon Tech Services Pvt. Ltd., Chennai.",
          },
          {
            title: "2. Relief Sought",
            content:
              "Payment of statutory gratuity, 2 months notice pay, and full & final settlement.",
          },
        ],
      },
    ],
    evidence: [
      {
        id: "ev-appt",
        fileName: "Appointment_Letter_2020.pdf",
        fileType: "PDF",
        meta: "PDF • 5 Pages",
        status: "Verified",
        exhibitLabel: "EXHIBIT A — APPOINTMENT LETTER",
        previewText:
          "Confirms joining date 02 Jan 2020 and 60-day mutual notice period clause.",
      },
    ],
    tasks: [
      {
        id: "t3",
        title: "Serve statutory demand notice for gratuity",
        due: "29 Dec 2026",
        done: false,
      },
    ],
    hearings: [
      {
        date: "05 Jan 2027 • 10:30 AM",
        title: "Preliminary Conciliation Hearing",
        forum: "Labour Court, Chennai",
        notes: "Bring service records and salary slips.",
      },
    ],
  },
  {
    id: "CASE-2026-0081",
    title: "Cheque Dishonour Notice (Sec. 138 NI Act)",
    clientName: "Neha Sharma",
    forum: "Metropolitan Magistrate Court, Bengaluru",
    category: "Commercial & Banking",
    status: "Active",
    nextHearing: "12 Jan 2027 • 11:00 AM",
    summary:
      "Prosecution under Section 138 of the Negotiable Instruments Act for dishonoured cheque of ₹4,50,000 towards supply invoices.",
    conversationId: "CASE-2026-0081",
    documents: [
      {
        id: "DOC-0081-V1",
        title: "NI_Act_138_Complaint_v1.0.pdf",
        fileName: "NI_Act_138_Complaint_v1.0.pdf",
        version: "Client-Approved v1.0",
        status: "Locked 17 Dec 2026",
        lockedDate: "17 Dec 2026",
        sections: [
          {
            title: "1. Parties & Dishonour Details",
            content:
              "Complainant: Neha Sharma. Cheque returned unpaid with memo 'Funds Insufficient'.",
          },
        ],
      },
    ],
    evidence: [
      {
        id: "ev-cheque-0081",
        fileName: "Dishonoured_Cheque_Return_Memo.pdf",
        fileType: "PDF",
        meta: "PDF • 2 Pages",
        status: "Verified",
        exhibitLabel: "EXHIBIT A — BANK RETURN MEMO",
        previewText: "Bank return memo dated 04 Dec 2026 citing insufficient funds.",
      },
    ],
    tasks: [
      {
        id: "t4",
        title: "Track 15-day statutory demand notice delivery",
        due: "02 Jan 2027",
        done: false,
      },
    ],
    hearings: [
      {
        date: "12 Jan 2027 • 11:00 AM",
        title: "Sworn Statement & Cognizance",
        forum: "Metropolitan Magistrate Court, Bengaluru",
        notes: "Carry original cheque and postal tracking receipt.",
      },
    ],
  },
  {
    id: "CASE-2026-0077",
    title: "Ancestral Partition & Injunction Suit",
    clientName: "Rajeshwar Iyer",
    forum: "City Civil Court, Chennai",
    category: "Property & Civil",
    status: "Active",
    nextHearing: "19 Jan 2027 • 10:30 AM",
    summary:
      "Suit for 1/3rd undivided share in ancestral residential property and interim injunction against third-party alienation.",
    conversationId: "CASE-2026-0077",
    documents: [
      {
        id: "DOC-0077-V1",
        title: "Partition_Injunction_Plaint_v1.0.pdf",
        fileName: "Partition_Injunction_Plaint_v1.0.pdf",
        version: "Client-Approved v1.0",
        status: "Locked 13 Dec 2026",
        lockedDate: "13 Dec 2026",
        sections: [
          {
            title: "1. Genealogy & Schedule Property",
            content:
              "Plaintiff: Rajeshwar Iyer. Seeking partition by metes and bounds and ad-interim injunction.",
          },
        ],
      },
    ],
    evidence: [
      {
        id: "ev-ec-0077",
        fileName: "Encumbrance_Certificate_2026.pdf",
        fileType: "PDF",
        meta: "PDF • 5 Pages",
        status: "Verified",
        exhibitLabel: "EXHIBIT A — ENCUMBRANCE CERTIFICATE",
        previewText: "Certified EC from Sub-Registrar office covering 1998–2026.",
      },
    ],
    tasks: [
      {
        id: "t5",
        title: "Prepare Order XXXIX Rule 1 & 2 interim injunction affidavit",
        due: "08 Jan 2027",
        done: false,
      },
    ],
    hearings: [
      {
        date: "19 Jan 2027 • 10:30 AM",
        title: "Interim Injunction Hearing",
        forum: "City Civil Court, Chennai",
        notes: "File certified EC and genealogy tree.",
      },
    ],
  },
];

const DEMO_STAGE2_CASE_IDS = new Set(["CASE-2026-0081", "CASE-2026-0077"]);

export function loadAdvocateCases(): AdvocateCaseItem[] {
  if (typeof window === "undefined") return DEFAULT_ADVOCATE_CASES;
  try {
    const raw = window.localStorage.getItem(ADV_CASES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed) && parsed.length > 0) {
        const normalized = (parsed as AdvocateCaseItem[]).map((c) =>
          c.id === "CASE-2026-0084" && c.conversationId === "CASE-2026-0089"
            ? { ...c, conversationId: "CASE-2026-0084" }
            : c
        );
        const existingIds = new Set(normalized.map((c) => c.id));
        const missingDemoCases = DEFAULT_ADVOCATE_CASES.filter(
          (c) => DEMO_STAGE2_CASE_IDS.has(c.id) && !existingIds.has(c.id)
        );
        return missingDemoCases.length > 0
          ? [...normalized, ...missingDemoCases]
          : normalized;
      }
    }
  } catch {
    // Fallback
  }
  return DEFAULT_ADVOCATE_CASES;
}

export function saveAdvocateCases(list: AdvocateCaseItem[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ADV_CASES_KEY, JSON.stringify(list));
  } catch {
    // Ignore
  }
}

/* -------------------------------------------------------------------------- */
/* 5. My Documents, Profile, Availability, Notifications, Settings (12–16)    */
/* -------------------------------------------------------------------------- */

export interface AdvocateDocumentRecord {
  id: string;
  fileName: string;
  category: "Client Case Documents" | "Uploaded Evidence" | "Advocate Drafts";
  caseId: string;
  updatedDate: string;
  status: string;
  href: string;
}

export const DEFAULT_ADVOCATE_DOCUMENTS: AdvocateDocumentRecord[] = [
  {
    id: "adoc-1",
    fileName: "RERA_Delay_Approved_Case_v2.1.pdf",
    category: "Client Case Documents",
    caseId: "CASE-2026-0089",
    updatedDate: "19 Dec 2026",
    status: "Client-Approved",
    href: "/advocate/cases/CASE-2026-0089/documents/DOC-0089-V2",
  },
  {
    id: "adoc-2",
    fileName: "Builder_Buyer_Agreement_2023.pdf",
    category: "Uploaded Evidence",
    caseId: "CASE-2026-0089",
    updatedDate: "18 Dec 2026",
    status: "Verified",
    href: "/advocate/cases/CASE-2026-0089/evidence/ev-agreement",
  },
  {
    id: "adoc-3",
    fileName: "Draft_RERA_Section18_Notice.docx",
    category: "Advocate Drafts",
    caseId: "CASE-2026-0089",
    updatedDate: "20 Dec 2026",
    status: "Draft",
    href: "/advocate/cases/CASE-2026-0089",
  },
  {
    id: "adoc-4",
    fileName: "Employment_Termination_Case_v1.0.pdf",
    category: "Client Case Documents",
    caseId: "CASE-2026-0084",
    updatedDate: "15 Dec 2026",
    status: "Client-Approved",
    href: "/advocate/cases/CASE-2026-0084/documents/DOC-0084-V1",
  },
];

export interface AdvocatePublicProfile {
  fullName: string;
  city: string;
  state: string;
  experienceYears: string;
  courts: string;
  languages: string;
  practiceAreas: string;
  bio: string;
  consultationFeeNote: string;
}

export const DEFAULT_ADVOCATE_PROFILE: AdvocatePublicProfile = {
  fullName: "Adv. Aarav Sharma",
  city: "Chennai",
  state: "Tamil Nadu",
  experienceYears: "8 Years",
  courts: "Madras High Court, Tamil Nadu RERA, District Consumer Commissions",
  languages: "English, Tamil, Hindi",
  practiceAreas: "Property & RERA, Consumer Protection, Employment & Labour",
  bio: "Practicing advocate in Chennai focusing on RERA possession delay claims, consumer warranty disputes, and employment severance representation.",
  consultationFeeNote: "Initial Stage 1 document review prior to consultation.",
};

export interface AdvocateNotificationRecord {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  category: "Requests" | "Messages" | "Cases" | "Verification";
  unread: boolean;
  href: string;
}

export const DEFAULT_ADVOCATE_NOTIFICATIONS: AdvocateNotificationRecord[] = [
  {
    id: "an-1",
    title: "New Stage 1 Conversation Request",
    detail: "Priya Nair shared Approved Doc v1.2 for NS-2026-0148.",
    timestamp: "1 hour ago",
    category: "Requests",
    unread: true,
    href: "/advocate/requests/NS-2026-0148",
  },
  {
    id: "an-2",
    title: "Client Message Received",
    detail: "Vikram Mehta uploaded Electricity_Bill_Receipt.pdf (NS-2026-0145).",
    timestamp: "Yesterday",
    category: "Messages",
    unread: true,
    href: "/advocate/messages?conversationId=NS-2026-0145",
  },
  {
    id: "an-3",
    title: "Upcoming TNRERA Admission Hearing",
    detail: "CASE-2026-0089 hearing scheduled for 28 Dec 2026 at 11:30 AM.",
    timestamp: "18 Dec 2026",
    category: "Cases",
    unread: false,
    href: "/advocate/cases/CASE-2026-0089",
  },
];

/* -------------------------------------------------------------------------- */
/* 6. Advocate Demo Session Lifecycle                                         */
/* -------------------------------------------------------------------------- */

export const ADV_DEMO_SESSION_KEY = "ns_adv_demo_session";

const ADV_STORAGE_KEYS = [
  ADV_VERIFICATION_KEY,
  ADV_REQUESTS_KEY,
  ADV_MESSAGES_KEY,
  ADV_CASES_KEY,
  "ns_adv_profile_v1",
  "ns_adv_availability_v1",
  "ns_adv_notifications_v1",
  "ns_adv_settings_v1",
];

export function clearAdvocateDemoSession(): void {
  if (typeof window === "undefined") return;
  try {
    for (const key of ADV_STORAGE_KEYS) {
      window.localStorage.removeItem(key);
    }
    window.localStorage.setItem(ADV_DEMO_SESSION_KEY, "logged_out");
  } catch {
    // Ignore storage errors
  }
}

export function isAdvocateDemoLoggedOut(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(ADV_DEMO_SESSION_KEY) === "logged_out";
  } catch {
    return false;
  }
}

export function startAdvocateDemoSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(ADV_DEMO_SESSION_KEY);
  } catch {
    // Ignore storage errors
  }
}
