"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

type TopicKey = "consumer" | "tenancy" | "notice";

interface TopicItem {
  key: TopicKey;
  label: string;
  title: string;
  body: string;
}

const TOPICS: TopicItem[] = [
  {
    key: "consumer",
    label: "Consumer Complaint",
    title: "Topic: Consumer Complaint Filing",
    body: "Understand notice requirements, supporting receipts, and how matters are submitted to the appropriate commission.",
  },
  {
    key: "tenancy",
    label: "Rental Agreement",
    title: "Topic: Rental & Tenancy Agreements",
    body: "Review standard clauses, notice periods, and security deposit terms before preparing a formal request.",
  },
  {
    key: "notice",
    label: "Written Notice",
    title: "Topic: Written Legal Notice",
    body: "Learn what key facts, dates, and supporting records are typically organized prior to advocate review.",
  },
];

const TOPIC_MAP: Record<TopicKey, TopicItem> = {
  consumer: TOPICS[0]!,
  tenancy: TOPICS[1]!,
  notice: TOPICS[2]!,
};

/**
 * Interactive topic switcher for the AI Legal Information Assistant inside the Midnight Ink Services band.
 */
export function HomeServiceTopicPreview() {
  const [activeKey, setActiveKey] = React.useState<TopicKey>("consumer");
  const activeTopic = TOPIC_MAP[activeKey];

  return (
    <div className="border border-ivory/20 rounded-sm p-4 sm:p-5 bg-ivory/5 flex flex-col gap-4">
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Sample legal topics"
      >
        {TOPICS.map((topic) => {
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
        className="border-t border-ivory/15 pt-3.5 text-xs sm:text-sm leading-relaxed"
      >
        <p className="font-semibold text-ivory mb-1">{activeTopic.title}</p>
        <p className="text-ivory/75">{activeTopic.body}</p>
      </div>
    </div>
  );
}
