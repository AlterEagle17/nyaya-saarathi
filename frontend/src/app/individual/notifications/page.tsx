"use client";

import * as React from "react";
import Link from "next/link";
import { BellOff } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";
import { INDIVIDUAL_NOTIFICATIONS } from "@/features/individual/mock-data";

export default function IndividualNotificationsPage() {
  const [items, setItems] = React.useState(INDIVIDUAL_NOTIFICATIONS);
  const [tab, setTab] = React.useState("all");

  const filtered = items.filter((n) => {
    if (tab === "unread") return n.unread;
    if (tab === "read") return !n.unread;
    return true;
  });

  const unreadCount = items.filter((n) => n.unread).length;

  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/individual/dashboard" },
          { label: "Notifications" },
        ]}
        title="Notifications"
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              setItems((prev) => prev.map((n) => ({ ...n, unread: false })))
            }
          >
            Mark all as read
          </Button>
        }
      />

      <Tabs
        activeId={tab}
        onChange={setTab}
        items={[
          { id: "all", label: "All", count: items.length },
          { id: "unread", label: "Unread", count: unreadCount },
          { id: "read", label: "Read", count: items.length - unreadCount },
        ]}
      />

      {filtered.length === 0 ? (
        <EmptyState
          icon={BellOff}
          title="No notifications in this view"
          description="You are all caught up for this filter."
        />
      ) : (
        <div className="space-y-gutter-sm">
          {filtered.map((n) => (
            <Link
              key={n.id}
              href={n.href}
              className="block p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:border-light-primary transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-title text-title-md">{n.title}</h2>
                <div className="flex items-center gap-2">
                  {n.unread ? <StatusBadge label="Unread" tone="primary" /> : null}
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {n.time}
                  </span>
                </div>
              </div>
              <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                {n.body}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
