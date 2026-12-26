"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bell, CheckCheck } from "lucide-react";
import {
  DEFAULT_ADVOCATE_NOTIFICATIONS,
  type AdvocateNotificationRecord,
} from "@/features/advocate/portal-store";

const ADV_NOTIF_KEY = "ns_adv_notifications_v1";
type CategoryFilter = "All" | AdvocateNotificationRecord["category"];

export default function AdvocateNotificationsPage() {
  const [items, setItems] = useState<AdvocateNotificationRecord[]>(
    DEFAULT_ADVOCATE_NOTIFICATIONS
  );
  const [filter, setFilter] = useState<CategoryFilter>("All");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(ADV_NOTIF_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed) && parsed.length > 0) {
          setItems(parsed as AdvocateNotificationRecord[]);
        }
      }
    } catch {
      // Fallback
    }
  }, []);

  const persist = (next: AdvocateNotificationRecord[]) => {
    setItems(next);
    try {
      window.localStorage.setItem(ADV_NOTIF_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const markAllRead = () => {
    persist(items.map((n) => ({ ...n, unread: false })));
  };

  const markOneRead = (id: string) => {
    persist(items.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  };

  const filtered =
    filter === "All" ? items : items.filter((n) => n.category === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#17212B]">Notifications</h1>
          <p className="text-sm text-slate-600 mt-1">
            Alerts for Stage 1 requests, client messages, hearings, and verification updates.
          </p>
        </div>
        <button
          type="button"
          onClick={markAllRead}
          className="px-3.5 py-2 rounded border border-slate-200 bg-white hover:border-[#315CFF] text-xs font-semibold text-[#17212B] inline-flex items-center gap-1.5 shrink-0"
        >
          <CheckCheck className="w-4 h-4 text-[#315CFF]" /> Mark all as read
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {(["All", "Requests", "Messages", "Cases", "Verification"] as const).map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#315CFF] text-white"
                  : "border border-slate-200 bg-white text-[#17212B] hover:border-[#315CFF]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <section className="bg-white border border-slate-200 rounded-md divide-y divide-slate-200">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <Bell className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="font-display text-base font-semibold text-[#17212B]">
              No notifications in this category
            </p>
          </div>
        ) : (
          filtered.map((n) => (
            <div
              key={n.id}
              className={`p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                n.unread ? "bg-[#315CFF]/[0.03]" : ""
              }`}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-[#F6F5F0] border border-slate-200 text-xs font-semibold text-[#17212B]">
                    {n.category}
                  </span>
                  {n.unread && (
                    <span className="w-2 h-2 rounded-full bg-[#315CFF]" aria-label="Unread" />
                  )}
                  <span className="text-xs text-slate-400">{n.timestamp}</span>
                </div>
                <h2 className="font-display text-base font-semibold text-[#17212B]">{n.title}</h2>
                <p className="text-sm text-slate-600">{n.detail}</p>
              </div>
              <Link
                href={n.href}
                onClick={() => markOneRead(n.id)}
                className="px-3.5 py-2 rounded border border-slate-200 bg-[#F6F5F0] hover:border-[#315CFF] text-xs font-semibold text-[#17212B] shrink-0 inline-flex items-center gap-1"
              >
                Open <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
