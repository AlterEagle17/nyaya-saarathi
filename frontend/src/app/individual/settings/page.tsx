"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";

export default function IndividualSettingsPage() {
  const [emailAlerts, setEmailAlerts] = React.useState(true);
  const [smsAlerts, setSmsAlerts] = React.useState(true);
  const [language, setLanguage] = React.useState("English");
  const [saved, setSaved] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [deleteAck, setDeleteAck] = React.useState(false);

  return (
    <div className="space-y-gutter-lg max-w-4xl">
      <PageHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/individual/dashboard" },
          { label: "Settings" },
        ]}
        title="Account Settings"
      />

      {saved ? (
        <div role="status" className="p-3 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-2 font-body text-body-sm">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Preferences updated locally (demo UI).</span>
        </div>
      ) : null}

      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
        <h2 className="font-title text-title-md">Account &amp; Password</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md font-body text-body-sm">
          <div>
            <p className="font-label text-label-sm text-light-on-surface-variant">Email</p>
            <p className="font-medium">aarav.sharma@example.in</p>
          </div>
          <div>
            <p className="font-label text-label-sm text-light-on-surface-variant">Mobile</p>
            <p className="font-medium">+91 98200 12345</p>
          </div>
        </div>
        <Link
          href="/reset-password"
          className="inline-flex items-center px-4 py-2 rounded border border-light-border font-label text-label-sm hover:border-light-primary"
        >
          Change Password
        </Link>
      </section>

      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
        <h2 className="font-title text-title-md">Notifications &amp; Language</h2>
        <label className="flex items-center gap-2 font-body text-body-sm cursor-pointer">
          <input
            type="checkbox"
            checked={emailAlerts}
            onChange={(e) => setEmailAlerts(e.target.checked)}
            className="rounded border-light-border text-light-primary focus:ring-accent"
          />
          <span>Email notifications for legal request updates</span>
        </label>
        <label className="flex items-center gap-2 font-body text-body-sm cursor-pointer">
          <input
            type="checkbox"
            checked={smsAlerts}
            onChange={(e) => setSmsAlerts(e.target.checked)}
            className="rounded border-light-border text-light-primary focus:ring-accent"
          />
          <span>SMS notifications for consultation reminders</span>
        </label>
        <div className="max-w-xs space-y-1.5">
          <label htmlFor="settings-lang" className="block font-label text-label-sm">
            Interface Language
          </label>
          <Select
            id="settings-lang"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Marathi</option>
          </Select>
        </div>
        <Button onClick={() => setSaved(true)}>Save Preferences</Button>
      </section>

      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-title text-title-md">Active Sessions (Demo UI)</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Chrome on Desktop • Mumbai, IN (Current session)
          </p>
        </div>
        <Link
          href="/login"
          className="px-4 py-2 rounded border border-light-border font-label text-label-sm hover:border-light-primary"
        >
          Sign Out
        </Link>
      </section>

      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-red-200 dark:border-red-900 space-y-gutter-sm">
        <h2 className="font-title text-title-md text-red-800 dark:text-red-300">
          Delete Account
        </h2>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Permanently deactivate or delete your account (prototype confirmation only; no
          real deletion occurs).
        </p>
        {deleteAck ? (
          <p className="font-label text-label-sm text-red-700">
            Prototype notice: Account deletion confirmation acknowledged locally.
          </p>
        ) : null}
        <Button variant="danger" onClick={() => setConfirmOpen(true)}>
          Delete Account
        </Button>
      </section>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => setDeleteAck(true)}
        title="Confirm Account Deletion?"
        description="This is a prototype confirmation dialog. No real account data will be deleted."
        confirmLabel="Confirm"
        danger
      />
    </div>
  );
}
