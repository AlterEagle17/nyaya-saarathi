"use client";

export interface AiMessage {
  role: "ai" | "user";
  time: string;
  text: string;
  stage?: string;
  kind?: "ready_for_draft";
  files?: string[];
}

export interface AiDraft {
  title: string;
  category: string;
  parties: string;
  facts: string;
  timeline: string;
  relief: string;
  legalGrounds?: string;
  evidenceSummary?: string;
  declaration?: string;
}

export interface ExtractedFactItem {
  id: string;
  label: string;
  value: string;
  status: "pending" | "approved" | "rejected";
}

export interface AiAnalysisVerification {
  facts: ExtractedFactItem[];
  missingInfoNote: string;
  verifiedConfirmed: boolean;
}

export interface CustomIntakeData {
  title: string;
  category: string;
  description: string;
  incidentDate: string;
  parties: string;
  relief: string;
}

export interface AiConversation {
  id: string;
  title: string;
  timestamp: string;
  stage: string;
  followUpStep: number;
  intakeMode?: "custom" | "predefined" | "chat";
  intakeCategory?: string;
  customIntake?: CustomIntakeData;
  questionnaireAnswers?: Record<string, string | string[]>;
  analysisVerification?: AiAnalysisVerification;
  pinned?: boolean;
  approved?: boolean;
  approvedContentHash?: string;
  caseId?: string;
  folderId?: string;
  requestId?: string;
  files: string[];
  messages: AiMessage[];
  draft?: AiDraft;
}

export const AI_STORE_KEY = "ns_ai_conversations_v1";
export const AI_ACTIVE_KEY = "ns_ai_active_conv_v1";

export const INITIAL_AI_GREETING =
  "Namaste! I'm your Nyaya Saarathi AI Assistant. Please tell me what happened in your own words—you don't need legal terminology. I'll ask a few quick follow-up questions one at a time and help you prepare your Case Document Draft.";

export const DEFAULT_AI_CONVERSATIONS: AiConversation[] = [
  {
    id: "conv-1",
    title: "Defective Washing Machine Refund",
    timestamp: "Today · 2:15 PM",
    stage: "Ready for Draft",
    followUpStep: 4,
    files: ["Tax_Invoice_Apex.pdf", "Service_JobSheet.jpg"],
    messages: [
      {
        role: "ai",
        time: "2:10 PM",
        text: INITIAL_AI_GREETING,
        stage: "Legal Issue Description",
      },
      {
        role: "user",
        time: "2:11 PM",
        text: "I purchased a WashPro 7kg washing machine from Apex Electronics in Pune on 12 Oct 2026 for ₹34,500. Within 3 weeks the motor failed. Two technician visits did not fix it, and both the dealer and brand are refusing a replacement or refund.",
      },
      {
        role: "ai",
        time: "2:11 PM",
        text: "Thank you for explaining that clearly. This looks like a Consumer Protection matter involving a defective product and deficiency in service.\n\nHave you contacted the dealer or brand in writing (email, support ticket, or job sheet), and what was their response?",
        stage: "Information Collection",
      },
      {
        role: "user",
        time: "2:13 PM",
        text: "Yes, I raised two service complaints (#WP-88412 and #WP-89104) and emailed WashPro support, but they refused replacement.",
      },
      {
        role: "ai",
        time: "2:13 PM",
        text: "Do you have your purchase tax invoice or service job sheets to attach (optional), and what exact resolution are you seeking?",
        stage: "Information Collection",
      },
      {
        role: "user",
        time: "2:15 PM",
        text: "Yes, I have attached the tax invoice and service job sheet. I want a full refund of ₹34,500 plus ₹5,000 compensation.",
        files: ["Tax_Invoice_Apex.pdf", "Service_JobSheet.jpg"],
      },
      {
        role: "ai",
        time: "2:15 PM",
        kind: "ready_for_draft",
        text: "Thank you—I have collected the key dates, parties involved, prior actions, supporting proofs, and your requested resolution. Sufficient information has been gathered to prepare your Case Document Draft.",
        stage: "Ready for Draft",
      },
    ],
  },
  {
    id: "conv-2",
    title: "Airline Flight Cancellation Refund",
    timestamp: "Today · 11:05 AM",
    stage: "Information Collection",
    followUpStep: 1,
    files: ["Airline_SMS_Notice.png"],
    messages: [
      {
        role: "ai",
        time: "11:03 AM",
        text: INITIAL_AI_GREETING,
        stage: "Legal Issue Description",
      },
      {
        role: "user",
        time: "11:04 AM",
        text: "SkyJet Airways cancelled my Pune–Bengaluru flight 4 hours before departure and offered only a credit voucher instead of a full refund of ₹6,850.",
      },
      {
        role: "ai",
        time: "11:05 AM",
        text: "Thank you for sharing that. Under DGCA rules, short-notice cancellations generally entitle passengers to a full refund.\n\nWhat was the scheduled flight date, and did you book directly with the airline or through a travel portal?",
        stage: "Information Collection",
      },
    ],
  },
  {
    id: "conv-3",
    title: "Rental Security Deposit Recovery",
    timestamp: "Yesterday",
    stage: "Approved",
    approved: true,
    followUpStep: 4,
    files: ["Rental_Agreement_Kothrud.pdf"],
    messages: [
      {
        role: "ai",
        time: "Yesterday",
        text: INITIAL_AI_GREETING,
        stage: "Legal Issue Description",
      },
      {
        role: "user",
        time: "Yesterday",
        text: "My landlord in Kothrud has not returned my ₹45,000 security deposit 30 days after I handed over the keys.",
      },
      {
        role: "ai",
        time: "Yesterday",
        kind: "ready_for_draft",
        text: "Your Case Document (Rental Security Deposit — Case 002) has been prepared and approved.",
        stage: "Approved",
      },
    ],
  },
];

export function formatCurrentTime(): string {
  try {
    return new Date().toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });
  } catch {
    return "Just now";
  }
}

export function loadAiConversations(): AiConversation[] {
  if (typeof window === "undefined") return DEFAULT_AI_CONVERSATIONS;
  try {
    const raw = window.localStorage.getItem(AI_STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed)) {
        return parsed as AiConversation[];
      }
    }
  } catch {
    // Fallback to default conversations
  }
  return DEFAULT_AI_CONVERSATIONS;
}

export function saveAiConversations(list: AiConversation[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(AI_STORE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export function resolveActiveConversation(
  conversations: AiConversation[],
  paramConv?: string | null
): AiConversation {
  let activeId = paramConv || "";
  if (!activeId && typeof window !== "undefined") {
    try {
      activeId = window.localStorage.getItem(AI_ACTIVE_KEY) || "";
    } catch {
      activeId = "";
    }
  }
  const found =
    conversations.find((c) => c.id === activeId) ??
    conversations[0] ??
    DEFAULT_AI_CONVERSATIONS[0] ??
    createNewAiConversation();
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(AI_ACTIVE_KEY, found.id);
    } catch {
      // Ignore storage errors
    }
  }
  return found;
}

export function setActiveConversationId(id: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(AI_ACTIVE_KEY, id);
  } catch {
    // Ignore storage errors
  }
}

export function deleteAiConversation(id: string): AiConversation[] {
  const updated = loadAiConversations().filter((c) => c.id !== id);
  saveAiConversations(updated);
  if (typeof window !== "undefined") {
    try {
      const currentActive = window.localStorage.getItem(AI_ACTIVE_KEY);
      if (currentActive === id) {
        if (updated[0]) {
          window.localStorage.setItem(AI_ACTIVE_KEY, updated[0].id);
        } else {
          window.localStorage.removeItem(AI_ACTIVE_KEY);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }
  return updated;
}

export function getConversationResumeHref(conv: AiConversation): string {
  const q = `?conv=${encodeURIComponent(conv.id)}`;
  if (conv.approved) return `/individual/ai/final-approval${q}`;
  if (conv.stage === "Case Document Draft") {
    return `/individual/ai/document-draft${q}`;
  }
  if (conv.analysisVerification) return `/individual/ai/proof-analysis${q}`;
  return `/individual/ai/consultation${q}`;
}

export type ConversationPreparationStatus =
  | "Draft"
  | "In Progress"
  | "Document Ready"
  | "Approved";

export function getConversationPreparationStatus(
  conv: AiConversation
): ConversationPreparationStatus {
  if (conv.approved) return "Approved";
  if (conv.stage === "Case Document Draft" || conv.draft) {
    return "Document Ready";
  }
  if (
    conv.analysisVerification ||
    conv.messages.length > 1 ||
    conv.followUpStep > 0 ||
    conv.files.length > 0
  ) {
    return "In Progress";
  }
  return "Draft";
}

export function createNewAiConversation(options?: {
  intakeMode?: "custom" | "predefined" | "chat";
  intakeCategory?: string;
  title?: string;
}): AiConversation {
  const mode = options?.intakeMode ?? "chat";
  const category = options?.intakeCategory;
  const defaultTitle =
    options?.title ??
    (mode === "predefined" && category
      ? `${category} Intake`
      : mode === "custom"
      ? "New Custom Legal Case"
      : "New Legal Consultation");

  return {
    id: `conv-${Date.now()}`,
    title: defaultTitle,
    timestamp: "Just now",
    stage: "Legal Issue Description",
    followUpStep: 0,
    intakeMode: mode,
    intakeCategory: category,
    files: [],
    messages: [
      {
        role: "ai",
        time: formatCurrentTime(),
        text: INITIAL_AI_GREETING,
        stage: "Legal Issue Description",
      },
    ],
  };
}

export function inferMatterCategory(text: string): string {
  const t = text.toLowerCase();
  if (/rent|deposit|landlord|tenant|lease|flat/.test(t)) {
    return "Tenancy & Housing";
  }
  if (/flight|airline|ticket|cancel/.test(t)) {
    return "Consumer Protection (Aviation)";
  }
  if (/salary|employer|job|termination|wages|hr/.test(t)) {
    return "Employment & Labour";
  }
  if (/machine|appliance|product|defective|warranty|seller|dealer/.test(t)) {
    return "Consumer Protection";
  }
  return "Civil / Legal Preparation";
}

export function buildDraftFromConversation(conv: AiConversation): AiDraft {
  if (conv.draft) return conv.draft;

  const approvedFacts =
    conv.analysisVerification?.facts
      .filter((f) => f.status === "approved")
      .map((f) => `${f.label}: ${f.value}`) ?? [];

  if (conv.intakeMode === "custom" && conv.customIntake) {
    const ci = conv.customIntake;
    return {
      title: ci.title || conv.title || "Custom Legal Case Draft",
      category: ci.category || conv.intakeCategory || "Civil / Legal Preparation",
      parties:
        ci.parties ||
        `Complainant: Aarav Sharma (Demo Citizen Workspace)\nOpposite Party: As described in custom intake`,
      facts:
        approvedFacts.length > 0
          ? `${ci.description}\n\nUser-Verified Facts:\n${approvedFacts.join("\n")}`
          : ci.description || conv.title,
      timeline: ci.incidentDate
        ? `• Incident Date: ${ci.incidentDate}`
        : `• Initial intake recorded (${conv.timestamp || "Today"}).`,
      relief:
        ci.relief ||
        "Appropriate legal relief, refund, or formal resolution as per applicable law.",
    };
  }

  if (conv.intakeMode === "predefined" && conv.questionnaireAnswers) {
    const entries = Object.entries(conv.questionnaireAnswers)
      .map(([k, v]) => `• ${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
      .join("\n");
    return {
      title: conv.title || `${conv.intakeCategory ?? "Guided"} Case Draft`,
      category: conv.intakeCategory || "Civil / Legal Preparation",
      parties: `Complainant: Aarav Sharma (Demo Citizen Workspace)\nOpposite Party: Specified in guided questionnaire`,
      facts:
        approvedFacts.length > 0
          ? `User-Verified Facts:\n${approvedFacts.join("\n")}`
          : entries || conv.title,
      timeline: entries || `• Guided questionnaire completed (${conv.timestamp || "Today"}).`,
      relief:
        "Appropriate legal relief or resolution based on verified questionnaire responses.",
    };
  }

  const userMsgs = conv.messages.filter((m) => m.role === "user");
  const combined = userMsgs.map((m) => m.text).join("\n\n");
  const lastUserText = userMsgs[userMsgs.length - 1]?.text ?? "";
  return {
    title: conv.title || "Legal Case Document Draft",
    category: conv.intakeCategory || inferMatterCategory(combined),
    parties: `Complainant: Aarav Sharma (Demo Citizen Workspace)\nOpposite Party: As described in supplied facts (${conv.title || "Respondent"})`,
    facts:
      approvedFacts.length > 0
        ? `${userMsgs[0]?.text ?? conv.title}\n\nUser-Verified Facts:\n${approvedFacts.join("\n")}`
        : userMsgs[0]?.text ?? conv.title,
    timeline:
      userMsgs.length > 1
        ? userMsgs
            .slice(1)
            .map((m, idx) => `• Follow-up ${idx + 1}: ${m.text}`)
            .join("\n")
        : `• Initial issue recorded (${conv.timestamp || "Today"}).`,
    relief:
      lastUserText.length > 0 && lastUserText.length < 220
        ? lastUserText
        : "Appropriate legal relief, refund, or formal resolution as per applicable law.",
  };
}
