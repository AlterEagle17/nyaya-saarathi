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
  required: boolean;
  fileName: string;
  uploadedDate: string;
  status: "Verified (Demo)" | "Pending Review" | "Action Required" | "Not Uploaded";
}

export interface VerificationState {
  status: VerificationStatusKey;
  enrolmentNo: string;
  barCouncil: string;
  enrolmentYear: string;
  aibeStatus: string;
  documents: VerificationDocumentItem[];
}

export const ADV_VERIFICATION_KEY = "ns_adv_verification_v1";

export const DEFAULT_VERIFICATION_STATE: VerificationState = {
  status: "under_review",
  enrolmentNo: "TN/1842/2018",
  barCouncil: "Bar Council of Tamil Nadu & Puducherry",
  enrolmentYear: "2018",
  aibeStatus: "AIBE-XIII Cleared (Certificate Uploaded)",
  documents: [
    {
      id: "v-photo",
      label: "Professional Photograph",
      required: true,
      fileName: "adv_aarav_portrait.jpg",
      uploadedDate: "14 Aug 2026",
      status: "Pending Review",
    },
    {
      id: "v-enrolment",
      label: "Bar Council Enrolment Certificate",
      required: true,
      fileName: "TN_Bar_Enrolment_1842_2018.pdf",
      uploadedDate: "14 Aug 2026",
      status: "Pending Review",
    },
    {
      id: "v-cop",
      label: "Certificate of Practice / AIBE",
      required: true,
      fileName: "AIBE_XIII_COP_Certificate.pdf",
      uploadedDate: "14 Aug 2026",
      status: "Pending Review",
    },
    {
      id: "v-id",
      label: "Government Photo ID",
      required: false,
      fileName: "Bar_ID_Card_Front_Back.pdf",
      uploadedDate: "14 Aug 2026",
      status: "Pending Review",
    },
  ],
};

export function loadVerificationState(): VerificationState {
  if (typeof window === "undefined") return DEFAULT_VERIFICATION_STATE;
  try {
    const raw = window.localStorage.getItem(ADV_VERIFICATION_KEY);
    if (raw) return JSON.parse(raw) as VerificationState;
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
  evidenceCount: number;
  evidenceFiles: string[];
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
];

export function loadAdvocateRequests(): AdvocateRequestItem[] {
  if (typeof window === "undefined") return DEFAULT_ADVOCATE_REQUESTS;
  try {
    const raw = window.localStorage.getItem(ADV_REQUESTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as AdvocateRequestItem[];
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
];

export function loadAdvocateThreads(): AdvocateMessageThread[] {
  if (typeof window === "undefined") return DEFAULT_ADVOCATE_THREADS;
  try {
    const raw = window.localStorage.getItem(ADV_MESSAGES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as AdvocateMessageThread[];
      }
    }
  } catch {
    // Fallback
  }
  return DEFAULT_ADVOCATE_THREADS;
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
  hearings: { date: string; title: string; forum: string; notes: string }[];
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
    conversationId: "CASE-2026-0089",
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
];

export function loadAdvocateCases(): AdvocateCaseItem[] {
  if (typeof window === "undefined") return DEFAULT_ADVOCATE_CASES;
  try {
    const raw = window.localStorage.getItem(ADV_CASES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as AdvocateCaseItem[];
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
    href: "/advocate/messages/NS-2026-0145",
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
