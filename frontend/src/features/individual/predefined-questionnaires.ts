"use client";

export type QuestionType =
  | "yes_no"
  | "single"
  | "multi"
  | "amount"
  | "date"
  | "text";

export interface GuidedQuestion {
  id: string;
  prompt: string;
  type: QuestionType;
  required?: boolean;
  placeholder?: string;
  options?: string[];
}

export interface PredefinedCategoryConfig {
  id: string;
  label: string;
  description: string;
  questions: GuidedQuestion[];
}

export const PREDEFINED_CATEGORIES: PredefinedCategoryConfig[] = [
  {
    id: "payment-financial",
    label: "Payment and Financial Disputes",
    description: "Unpaid invoices, loans, bounced cheques, or service dues.",
    questions: [
      {
        id: "pf-agreed",
        prompt: "Did another person or company agree to pay you?",
        type: "yes_no",
        required: true,
      },
      {
        id: "pf-party",
        prompt: "Who is the other party (person or business name)?",
        type: "text",
        required: true,
        placeholder: "e.g., Horizon Solutions Pvt. Ltd.",
      },
      {
        id: "pf-agreed-amount",
        prompt: "What was the total agreed amount (in INR)?",
        type: "amount",
        required: true,
        placeholder: "e.g., 50000",
      },
      {
        id: "pf-delivered",
        prompt: "Have you delivered the agreed product or service?",
        type: "yes_no",
        required: true,
      },
      {
        id: "pf-received-amount",
        prompt: "How much payment have you received so far (in INR)?",
        type: "amount",
        required: true,
        placeholder: "e.g., 15000",
      },
      {
        id: "pf-unpaid-amount",
        prompt: "What amount remains unpaid (in INR)?",
        type: "amount",
        required: true,
        placeholder: "e.g., 35000",
      },
      {
        id: "pf-due-date",
        prompt: "When was the payment due?",
        type: "date",
        required: true,
      },
      {
        id: "pf-contacted",
        prompt: "How have you contacted the other party?",
        type: "multi",
        required: true,
        options: [
          "Email / Written Reminder",
          "WhatsApp / SMS",
          "Phone Call",
          "Legal Notice",
          "Not Contacted Yet",
        ],
      },
    ],
  },
  {
    id: "employment",
    label: "Employment Disputes",
    description: "Unpaid salary, wrongful termination, gratuity, or notice pay.",
    questions: [
      {
        id: "emp-issue-type",
        prompt: "What is the primary employment issue?",
        type: "single",
        required: true,
        options: [
          "Unpaid Salary / Full & Final Settlement",
          "Wrongful Termination",
          "Withheld Gratuity / PF",
          "Experience Letter / Relieving Refusal",
        ],
      },
      {
        id: "emp-employer",
        prompt: "What is the employer / company name?",
        type: "text",
        required: true,
        placeholder: "e.g., Acme Tech Services Pvt. Ltd.",
      },
      {
        id: "emp-date",
        prompt: "When did the dispute or termination occur?",
        type: "date",
        required: true,
      },
      {
        id: "emp-dues",
        prompt: "Estimated unpaid salary or dues (in INR, if applicable)?",
        type: "amount",
        required: false,
        placeholder: "e.g., 85000",
      },
      {
        id: "emp-written-contract",
        prompt: "Do you have an appointment letter or written employment contract?",
        type: "yes_no",
        required: true,
      },
      {
        id: "emp-hr-raised",
        prompt: "Have you raised the issue with HR or management in writing?",
        type: "yes_no",
        required: true,
      },
    ],
  },
  {
    id: "consumer",
    label: "Consumer Complaints",
    description: "Defective products, warranty refusal, or service deficiency.",
    questions: [
      {
        id: "con-type",
        prompt: "Is this complaint about a product or a service?",
        type: "single",
        required: true,
        options: [
          "Defective Product / Appliance",
          "Warranty / Repair Refusal",
          "Travel / Airline / Hotel Refund",
          "E-commerce Non-Delivery / Wrong Item",
        ],
      },
      {
        id: "con-seller",
        prompt: "Name of the seller, brand, or service provider?",
        type: "text",
        required: true,
        placeholder: "e.g., Apex Electronics / Brand Support",
      },
      {
        id: "con-amount",
        prompt: "How much did you pay (in INR)?",
        type: "amount",
        required: true,
        placeholder: "e.g., 34500",
      },
      {
        id: "con-date",
        prompt: "Date of purchase or service booking?",
        type: "date",
        required: true,
      },
      {
        id: "con-invoice",
        prompt: "Do you have a tax invoice, receipt, or ticket?",
        type: "yes_no",
        required: true,
      },
      {
        id: "con-relief",
        prompt: "What resolution are you seeking?",
        type: "single",
        required: true,
        options: [
          "Full Refund",
          "Product Replacement",
          "Free Repair & Compensation",
        ],
      },
    ],
  },
  {
    id: "rental-property",
    label: "Rental and Property Disputes",
    description: "Security deposit recovery, eviction, or builder possession delay.",
    questions: [
      {
        id: "rp-type",
        prompt: "Which property or tenancy issue applies?",
        type: "single",
        required: true,
        options: [
          "Security Deposit Withheld by Landlord",
          "Builder Possession Delay (RERA)",
          "Eviction / Lease Violation",
          "Ancestral / Co-owner Partition Dispute",
        ],
      },
      {
        id: "rp-party",
        prompt: "Name of the landlord, tenant, or builder?",
        type: "text",
        required: true,
        placeholder: "e.g., Meridian Urban Developers / Landlord Name",
      },
      {
        id: "rp-amount",
        prompt: "Disputed deposit or property amount (in INR)?",
        type: "amount",
        required: true,
        placeholder: "e.g., 45000",
      },
      {
        id: "rp-date",
        prompt: "Key handover date or promised possession date?",
        type: "date",
        required: true,
      },
      {
        id: "rp-agreement",
        prompt: "Do you have a signed rental agreement or sale deed?",
        type: "yes_no",
        required: true,
      },
    ],
  },
  {
    id: "online-fraud",
    label: "Online Fraud",
    description: "UPI scams, unauthorized bank debits, or cyber impersonation.",
    questions: [
      {
        id: "of-channel",
        prompt: "How did the online fraud occur?",
        type: "single",
        required: true,
        options: [
          "Unauthorized UPI / Bank Transfer",
          "Fake Shopping / Investment Portal",
          "Phishing / KYC Impersonation",
          "Job / Loan Fee Scam",
        ],
      },
      {
        id: "of-amount",
        prompt: "Total financial loss (in INR)?",
        type: "amount",
        required: true,
        placeholder: "e.g., 25000",
      },
      {
        id: "of-date",
        prompt: "When did the unauthorized transaction take place?",
        type: "date",
        required: true,
      },
      {
        id: "of-reported",
        prompt: "Have you reported it to your bank or 1930 / cybercrime.gov.in?",
        type: "yes_no",
        required: true,
      },
      {
        id: "of-proofs",
        prompt: "Which evidence do you currently have?",
        type: "multi",
        required: true,
        options: [
          "Bank Statement / UTR Reference",
          "Payment Screenshots",
          "Chat / Call Logs",
          "Cybercrime Acknowledgement",
        ],
      },
    ],
  },
  {
    id: "contract",
    label: "Contract Disputes",
    description: "Breach of service agreement, vendor non-performance, or SOW dispute.",
    questions: [
      {
        id: "ct-party",
        prompt: "Who is the contracting party?",
        type: "text",
        required: true,
        placeholder: "Company or individual name",
      },
      {
        id: "ct-written",
        prompt: "Is there a signed written contract or SOW?",
        type: "yes_no",
        required: true,
      },
      {
        id: "ct-breach-date",
        prompt: "When did the breach or non-performance occur?",
        type: "date",
        required: true,
      },
      {
        id: "ct-value",
        prompt: "Contract or claim value (in INR)?",
        type: "amount",
        required: false,
        placeholder: "e.g., 120000",
      },
      {
        id: "ct-summary",
        prompt: "Briefly describe which obligation was not fulfilled.",
        type: "text",
        required: true,
        placeholder: "Describe the core breach in plain language",
      },
    ],
  },
  {
    id: "family",
    label: "Family Disputes",
    description: "Maintenance, custody, mutual separation, or domestic support.",
    questions: [
      {
        id: "fam-type",
        prompt: "Which family matter best describes your situation?",
        type: "single",
        required: true,
        options: [
          "Mutual Consent Separation / Divorce Guidance",
          "Maintenance / Alimony Support",
          "Child Custody / Visitation",
          "Family Property / Succession",
        ],
      },
      {
        id: "fam-date",
        prompt: "Relevant marriage or separation date (if applicable)?",
        type: "date",
        required: false,
      },
      {
        id: "fam-mediation",
        prompt: "Have both parties attempted mediation or family counselling?",
        type: "yes_no",
        required: true,
      },
      {
        id: "fam-summary",
        prompt: "Share key context or desired arrangement in your own words.",
        type: "text",
        required: true,
        placeholder: "Keep sensitive details concise",
      },
    ],
  },
  {
    id: "other",
    label: "Other Legal Issues",
    description: "Any other civil, municipal, or regulatory matter.",
    questions: [
      {
        id: "oth-title",
        prompt: "Give this matter a short title.",
        type: "text",
        required: true,
        placeholder: "e.g., Municipal Notice / Insurance Claim Denial",
      },
      {
        id: "oth-party",
        prompt: "Who is the other party or authority involved?",
        type: "text",
        required: true,
        placeholder: "Person, company, or authority name",
      },
      {
        id: "oth-date",
        prompt: "When did the main incident occur?",
        type: "date",
        required: true,
      },
      {
        id: "oth-summary",
        prompt: "Describe what happened and what outcome you are seeking.",
        type: "text",
        required: true,
        placeholder: "Describe in plain language",
      },
    ],
  },
];
