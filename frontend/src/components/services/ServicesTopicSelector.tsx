"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

type ServiceTopicKey = "consumer" | "fir" | "duties";

interface ServiceTopic {
  key: ServiceTopicKey;
  label: string;
  question: string;
  description: string;
}

const SERVICE_TOPICS: ServiceTopic[] = [
  {
    key: "consumer",
    label: "Consumer Rights",
    question: "How do I start a consumer complaint?",
    description:
      "Explore notice requirements, supporting purchase records, and the general steps before a Consumer Disputes Redressal Commission.",
  },
  {
    key: "fir",
    label: "FIR Procedures",
    question: "What are the basic steps in FIR procedures?",
    description:
      "Understand how complaints are recorded, what details are documented, and how citizens can obtain a copy of the report.",
  },
  {
    key: "duties",
    label: "Constitutional Duties",
    question: "Where can I read about Constitutional Duties?",
    description:
      "Explore fundamental rights and duties outlined for citizens in clear, plain-spoken educational summaries.",
  },
];

const TOPIC_MAP: Record<ServiceTopicKey, ServiceTopic> = {
  consumer: SERVICE_TOPICS[0]!,
  fir: SERVICE_TOPICS[1]!,
  duties: SERVICE_TOPICS[2]!,
};

/**
 * Interactive topic selector for the AI Legal Information Assistant on the Services page.
 */
export function ServicesTopicSelector() {
  const [activeKey, setActiveKey] = React.useState<ServiceTopicKey>("consumer");
  const activeTopic = TOPIC_MAP[activeKey];

  return (
    <div className="lg:col-span-6 border border-ivory/20 rounded-sm bg-ivory/5 p-5 sm:p-6 flex flex-col gap-4">
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Sample legal topics"
      >
        {SERVICE_TOPICS.map((topic) => {
          const isActive = topic.key === activeKey;
          return (
            <button
              key={topic.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveKey(topic.key)}
              className={cn(
                "px-3 py-1.5 rounded-sm text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime",
                isActive
                  ? "bg-lime text-ink"
                  : "bg-transparent text-ivory/80 border border-ivory/20 hover:border-ivory/50"
              )}
            >
              {topic.label}
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        className="border-t border-ivory/15 pt-4 text-xs sm:text-sm leading-relaxed space-y-2"
      >
        <p className="font-semibold text-ivory">{activeTopic.question}</p>
        <p className="text-ivory/75">{activeTopic.description}</p>
      </div>
    </div>
  );
}
