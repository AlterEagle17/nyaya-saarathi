export interface LegalResource {
  id: string;
  title: string;
  category: string;
  docType: "Citizen Handbook (PDF)" | "Statutory Digest (PDF)" | "Procedural Checklist (PDF)";
  fileSize: string;
  pages: number;
  updatedAt: string;
  publishedAt: string;
  source: string;
  summary: string;
  pdfPath: string | null;
  relatedIds: string[];
  featured?: boolean;
  section?: "featured" | "recent" | "popular";
  sampleSections: Array<{ heading: string; body: string }>;
}

export const RESOURCE_CATEGORIES = [
  "All Categories",
  "Indian Constitution",
  "Acts and Legislation",
  "Civil Law",
  "Criminal Law",
  "Family Law",
  "Property Law",
  "Consumer Rights",
  "Labour and Employment Law",
  "Legal Procedures",
  "Government Legal Resources",
] as const;

export const MOCK_RESOURCES: LegalResource[] = [
  {
    id: "consumer-protection-handbook",
    title: "Consumer Protection Act, 2019 — Citizen Handbook",
    category: "Consumer Rights",
    docType: "Citizen Handbook (PDF)",
    fileSize: "1.4 MB",
    pages: 18,
    updatedAt: "12 Dec 2026",
    publishedAt: "15 Nov 2026",
    source: "Sample Educational Reference",
    summary:
      "Practical guide to filing complaints, e-commerce rules, product liability, and Consumer Commission pecuniary jurisdictions.",
    pdfPath: null,
    relatedIds: ["nalsa-legal-aid", "tenancy-deposit-checklist"],
    section: "featured",
    sampleSections: [
      {
        heading: "1. Overview & Consumer Rights",
        body: "The Consumer Protection Act, 2019 strengthens consumer remedies across India by establishing the Central Consumer Protection Authority (CCPA), introducing product liability provisions, and enabling e-filing of complaints.",
      },
      {
        heading: "2. Pecuniary Jurisdiction Summary",
        body: "Complaints are filed before the District, State, or National Consumer Disputes Redressal Commission based on the value of goods or services paid as consideration.",
      },
    ],
  },
  {
    id: "fundamental-rights-digest",
    title: "Fundamental Rights & Legal Aid Remedies (Articles 14–32)",
    category: "Indian Constitution",
    docType: "Statutory Digest (PDF)",
    fileSize: "2.8 MB",
    pages: 24,
    updatedAt: "05 Dec 2026",
    publishedAt: "01 Nov 2026",
    source: "Sample Reference Digest",
    summary:
      "Overview of constitutional protections, writ remedies, and free legal aid eligibility under Article 39A.",
    pdfPath: null,
    relatedIds: ["nalsa-legal-aid", "fir-filing-procedure"],
    section: "featured",
    sampleSections: [
      {
        heading: "1. Equality & Personal Liberty",
        body: "Articles 14 through 21 guarantee equality before law, non-discrimination, and protection of life and personal liberty subject to procedure established by law.",
      },
      {
        heading: "2. Equal Justice and Free Legal Aid (Article 39A)",
        body: "Directs the State to ensure opportunities for securing justice are not denied to any citizen by reason of economic or other disabilities.",
      },
    ],
  },
  {
    id: "tenancy-deposit-checklist",
    title: "Residential Tenancy & Security Deposit Checklist",
    category: "Property Law",
    docType: "Procedural Checklist (PDF)",
    fileSize: "1.1 MB",
    pages: 9,
    updatedAt: "01 Dec 2026",
    publishedAt: "20 Oct 2026",
    source: "Nyaya Saarathi Guide",
    summary:
      "Essential clauses for Leave & License agreements, notice periods, and security deposit recovery steps.",
    pdfPath: null,
    relatedIds: ["consumer-protection-handbook", "workplace-gratuity-rights"],
    section: "featured",
    sampleSections: [
      {
        heading: "1. Essential Clauses Before Signing",
        body: "Verify lock-in period, notice duration, security deposit refund window, itemized deduction rules, and stamp duty registration.",
      },
    ],
  },
  {
    id: "fir-filing-procedure",
    title: "FIR Filing & Zero FIR Procedure Guide",
    category: "Legal Procedures",
    docType: "Procedural Checklist (PDF)",
    fileSize: "820 KB",
    pages: 8,
    updatedAt: "15 Dec 2026",
    publishedAt: "10 Dec 2026",
    source: "Nyaya Saarathi Guide",
    summary:
      "Step-by-step procedural awareness for registering an FIR, Zero FIR jurisdiction, and obtaining a free copy.",
    pdfPath: null,
    relatedIds: ["cyber-fraud-reporting", "fundamental-rights-digest"],
    section: "recent",
    sampleSections: [
      {
        heading: "1. Zero FIR Awareness",
        body: "A Zero FIR may be lodged at any police station irrespective of territorial jurisdiction in cognizable offences and later transferred to the jurisdictional station.",
      },
    ],
  },
  {
    id: "workplace-gratuity-rights",
    title: "Workplace Gratuity & Severance Rights",
    category: "Labour and Employment Law",
    docType: "Citizen Handbook (PDF)",
    fileSize: "960 KB",
    pages: 12,
    updatedAt: "11 Dec 2026",
    publishedAt: "04 Dec 2026",
    source: "Sample Educational Reference",
    summary:
      "Summary of continuous service eligibility, notice period obligations, and gratuity claim timelines.",
    pdfPath: null,
    relatedIds: ["tenancy-deposit-checklist", "nalsa-legal-aid"],
    section: "recent",
    sampleSections: [
      {
        heading: "1. Eligibility & Continuous Service",
        body: "Explains general statutory eligibility thresholds and documentation needed when raising a workplace settlement dispute.",
      },
    ],
  },
  {
    id: "cyber-fraud-reporting",
    title: "Cyber Fraud Reporting & Evidence Preservation",
    category: "Criminal Law",
    docType: "Procedural Checklist (PDF)",
    fileSize: "1.05 MB",
    pages: 10,
    updatedAt: "08 Dec 2026",
    publishedAt: "29 Nov 2026",
    source: "Nyaya Saarathi Guide",
    summary:
      "Checklist for preserving UPI/bank transaction references, screenshots, and filing timely cybercrime complaints.",
    pdfPath: null,
    relatedIds: ["fir-filing-procedure", "consumer-protection-handbook"],
    section: "popular",
    sampleSections: [
      {
        heading: "1. Immediate Preservation Steps",
        body: "Record transaction reference numbers, timestamps, sender identifiers, and official bank alert messages before contacting helpline 1930.",
      },
    ],
  },
  {
    id: "nalsa-legal-aid",
    title: "NALSA Legal Aid Eligibility Overview",
    category: "Government Legal Resources",
    docType: "Statutory Digest (PDF)",
    fileSize: "640 KB",
    pages: 6,
    updatedAt: "02 Dec 2026",
    publishedAt: "18 Nov 2026",
    source: "Sample Reference Digest",
    summary:
      "Overview of eligibility categories and application channels under the Legal Services Authorities framework.",
    pdfPath: null,
    relatedIds: ["fundamental-rights-digest", "consumer-protection-handbook"],
    section: "popular",
    sampleSections: [
      {
        heading: "1. Legal Services Authorities Framework",
        body: "Outlines how eligible citizens can apply for free legal services through District, State, or National Legal Services Authorities.",
      },
    ],
  },
];

export function findResourceById(id?: string | null): LegalResource | undefined {
  return MOCK_RESOURCES.find((item) => item.id === id);
}

export function getRelatedResources(resource: LegalResource): LegalResource[] {
  const fromIds = resource.relatedIds
    .map((id) => findResourceById(id))
    .filter((item): item is LegalResource => Boolean(item));
  if (fromIds.length > 0) return fromIds;
  return MOCK_RESOURCES.filter((item) => item.id !== resource.id).slice(0, 2);
}
