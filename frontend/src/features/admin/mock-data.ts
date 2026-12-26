export interface VerificationQueueItem {
  id: string;
  name: string;
  email: string;
  barCouncil: string;
  enrollmentNo: string;
  practiceArea: string;
  location: string;
  submittedAt: string;
  status: "Under Review" | "Approved" | "Rejected";
  documents: Array<{ name: string; type: string; size: string }>;
}

export const INITIAL_VERIFICATION_QUEUE: VerificationQueueItem[] = [
  {
    id: "ver-1",
    name: "Adv. Rohan Deshpande",
    email: "rohan.deshpande@example.in",
    barCouncil: "Bar Council of Maharashtra & Goa",
    enrollmentNo: "MAH/4412/2018",
    practiceArea: "Property & RERA Law",
    location: "Pune, Maharashtra",
    submittedAt: "18 Dec 2026",
    status: "Under Review",
    documents: [
      { name: "MAH_4412_2018_Enrollment_Certificate.pdf", type: "Enrollment Certificate", size: "910 KB" },
      { name: "Bar_ID_Rohan_Deshpande.pdf", type: "Bar Council ID", size: "540 KB" },
    ],
  },
  {
    id: "ver-2",
    name: "Adv. Meera Deshmukh",
    email: "meera.deshmukh@example.in",
    barCouncil: "Karnataka State Bar Council",
    enrollmentNo: "KAR/1842/2015",
    practiceArea: "Consumer Protection & Civil Law",
    location: "Bengaluru, Karnataka",
    submittedAt: "17 Dec 2026",
    status: "Under Review",
    documents: [
      { name: "KSBC_Enrolment_Certificate_KAR_1842.pdf", type: "Enrollment Certificate", size: "840 KB" },
      { name: "AIBE_Certificate_of_Practice.pdf", type: "Certificate of Practice", size: "510 KB" },
    ],
  },
  {
    id: "ver-3",
    name: "Adv. Ananya Chatterjee",
    email: "ananya.c@example.in",
    barCouncil: "Bar Council of West Bengal",
    enrollmentNo: "WB/2190/2019",
    practiceArea: "Labour & Employment Law",
    location: "Kolkata, West Bengal",
    submittedAt: "16 Dec 2026",
    status: "Under Review",
    documents: [
      { name: "WB_2190_2019_Bar_Certificate.pdf", type: "Enrollment Certificate", size: "770 KB" },
    ],
  },
];

export const ADMIN_AUDIT_EVENTS = [
  {
    timestamp: "18 Dec 2026, 16:18",
    actor: "Aarav Sharma (Individual)",
    event: "Case Document Approved & Locked (v1.2)",
    entity: "DOC-NS-2026-0148",
  },
  {
    timestamp: "18 Dec 2026, 14:05",
    actor: "Adv. Meera Deshmukh",
    event: "Stage 1 Conversation Accepted",
    entity: "NS-2026-0145",
  },
  {
    timestamp: "10 Dec 2026, 11:42",
    actor: "Adv. Rajesh Kulkarni",
    event: "Stage 2 Case Accepted (Workspace Created)",
    entity: "CASE-2026-0089",
  },
];

export type AdminUserRole = "individual" | "advocate" | "admin";
export type AdminUserStatus =
  | "Active"
  | "Inactive"
  | "Verification Pending"
  | "Suspended";

export interface AdminDemoUser {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: AdminUserRole;
  status: AdminUserStatus;
  registrationDate: string;
  lastActive: string;
  location: string;
  advocateVerification?: {
    enrollmentNo: string;
    barCouncil: string;
    verificationStatus: string;
  };
}

export const ADMIN_DEMO_USERS: AdminDemoUser[] = [
  {
    id: "USR-001",
    name: "Aarav Sharma",
    initials: "AS",
    email: "aarav.sharma@example.in",
    role: "individual",
    status: "Active",
    registrationDate: "12 Nov 2026",
    lastActive: "18 Dec 2026, 4:20 PM",
    location: "Chennai, Tamil Nadu",
  },
  {
    id: "USR-002",
    name: "Adv. Meera Deshmukh",
    initials: "MD",
    email: "meera.deshmukh@example.in",
    role: "advocate",
    status: "Verification Pending",
    registrationDate: "04 Dec 2026",
    lastActive: "18 Dec 2026, 2:05 PM",
    location: "Bengaluru, Karnataka",
    advocateVerification: {
      enrollmentNo: "KAR/1842/2015",
      barCouncil: "Karnataka State Bar Council",
      verificationStatus: "Under Review",
    },
  },
  {
    id: "USR-003",
    name: "Platform Admin",
    initials: "AD",
    email: "admin@example.com",
    role: "admin",
    status: "Active",
    registrationDate: "01 Oct 2026",
    lastActive: "Just now",
    location: "New Delhi, Delhi",
  },
  {
    id: "USR-004",
    name: "Priya Nair",
    initials: "PN",
    email: "priya.nair@example.in",
    role: "individual",
    status: "Active",
    registrationDate: "08 Dec 2026",
    lastActive: "18 Dec 2026, 11:15 AM",
    location: "Chennai, Tamil Nadu",
  },
  {
    id: "USR-005",
    name: "Adv. Rohan Deshpande",
    initials: "RD",
    email: "rohan.deshpande@example.in",
    role: "advocate",
    status: "Verification Pending",
    registrationDate: "15 Dec 2026",
    lastActive: "18 Dec 2026, 10:40 AM",
    location: "Pune, Maharashtra",
    advocateVerification: {
      enrollmentNo: "MAH/4412/2018",
      barCouncil: "Bar Council of Maharashtra & Goa",
      verificationStatus: "Under Review",
    },
  },
  {
    id: "USR-006",
    name: "Adv. Rajesh Kulkarni",
    initials: "RK",
    email: "rajesh.kulkarni@example.in",
    role: "advocate",
    status: "Active",
    registrationDate: "19 Oct 2026",
    lastActive: "17 Dec 2026, 6:10 PM",
    location: "Mumbai, Maharashtra",
    advocateVerification: {
      enrollmentNo: "MAH/2109/2014",
      barCouncil: "Bar Council of Maharashtra & Goa",
      verificationStatus: "Approved (Demo)",
    },
  },
  {
    id: "USR-007",
    name: "Vikram Mehta",
    initials: "VM",
    email: "vikram.mehta@example.in",
    role: "individual",
    status: "Inactive",
    registrationDate: "22 Oct 2026",
    lastActive: "02 Dec 2026, 9:05 AM",
    location: "Pune, Maharashtra",
  },
  {
    id: "USR-008",
    name: "Kiran Verma",
    initials: "KV",
    email: "kiran.verma@example.in",
    role: "individual",
    status: "Suspended",
    registrationDate: "14 Nov 2026",
    lastActive: "29 Nov 2026, 3:45 PM",
    location: "Jaipur, Rajasthan",
  },
];
