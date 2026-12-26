"use client";

import * as React from "react";
import Link from "next/link";
import {
  DEFAULT_PORTAL_NOTIFICATIONS,
  NOTIFICATIONS_EVENT,
  type PortalNotificationItem,
  loadPortalNotifications,
  savePortalNotifications,
} from "@/features/individual/portal-store";

const FILTER_OPTIONS = [
  "All",
  "Unread",
  "Request Updates",
  "Advocate Responses",
  "Messages",
  "Document Updates",
] as const;

export default function NotificationsPage() {
  const [notifications, setNotifications] = React.useState<
    PortalNotificationItem[]
  >(DEFAULT_PORTAL_NOTIFICATIONS);
  const [filter, setFilter] =
    React.useState<(typeof FILTER_OPTIONS)[number]>("All");

  React.useEffect(() => {
    setNotifications(loadPortalNotifications());
    const sync = () => setNotifications(loadPortalNotifications());
    window.addEventListener(NOTIFICATIONS_EVENT, sync);
    return () => window.removeEventListener(NOTIFICATIONS_EVENT, sync);
  }, []);

  const handleMarkAllRead = () => {
    const updated = notifications.map((n) => ({ ...n, unread: false }));
    setNotifications(updated);
    savePortalNotifications(updated);
  };

  const handleMarkOneRead = (id: string) => {
    const updated = notifications.map((n) =>
      n.id === id ? { ...n, unread: false } : n
    );
    setNotifications(updated);
    savePortalNotifications(updated);
  };

  const filtered = React.useMemo(() => {
    if (filter === "All") return notifications;
    if (filter === "Unread") return notifications.filter((n) => n.unread);
    return notifications.filter((n) => n.category === filter);
  }, [notifications, filter]);

  return (
    <div className="max-w-4xl mx-auto space-y-6 text-ink">
      {/* Filter Tabs & Mark All as Read */}
      <div className="bg-white border border-ink/15 rounded-sm p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {FILTER_OPTIONS.map((opt) => {
            const isSelected = filter === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setFilter(opt)}
                className={
                  isSelected
                    ? "px-3 py-1.5 rounded-sm bg-ink text-ivory text-xs font-semibold cursor-pointer"
                    : "px-3 py-1.5 rounded-sm bg-ivory text-ink/75 text-xs font-medium hover:text-ink cursor-pointer"
                }
              >
                {opt}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleMarkAllRead}
          className="text-xs font-semibold text-cobalt hover:underline cursor-pointer"
        >
          Mark All as Read
        </button>
      </div>

      {/* Notification List */}
      <div className="bg-white border border-ink/15 rounded-sm divide-y divide-ink/10">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-xs text-ink/65">
            No notifications in this category.
          </div>
        ) : (
          filtered.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => handleMarkOneRead(item.id)}
              className="p-4 sm:p-5 flex items-start justify-between gap-4 hover:bg-ivory/40 transition-colors"
            >
              <div className="flex items-start gap-3">
                <span
                  className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                    item.unread ? "bg-cobalt" : "bg-ink/20"
                  }`}
                />
                <div>
                  <p
                    className={`text-sm ${
                      item.unread
                        ? "font-semibold text-ink"
                        : "font-medium text-ink/80"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p
                    className={`text-xs mt-0.5 ${
                      item.unread ? "text-ink/70" : "text-ink/60"
                    }`}
                  >
                    {item.detail}
                  </p>
                  <p className="text-[11px] text-ink/45 mt-1">
                    {item.timestamp} • {item.category}
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-cobalt shrink-0">
                {item.actionLabel}
              </span>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
