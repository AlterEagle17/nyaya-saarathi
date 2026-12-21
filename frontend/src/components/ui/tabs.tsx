"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface TabItem {
  id: string;
  label: string;
  count?: number;
}

interface TabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
}

export function Tabs({ items, activeId, onChange, className }: TabsProps) {
  return (
    <div
      role="tablist"
      className={cn(
        "flex flex-wrap items-center gap-gutter-xs border-b border-light-border dark:border-dark-border pb-gutter-sm",
        className
      )}
    >
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded px-3 py-1.5 font-label text-label-sm transition-colors duration-state-change cursor-pointer",
              active
                ? "bg-light-primary dark:bg-cta text-light-on-primary"
                : "bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
            )}
          >
            <span>{item.label}</span>
            {typeof item.count === "number" ? (
              <span className="opacity-80">({item.count})</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
