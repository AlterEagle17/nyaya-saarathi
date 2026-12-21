"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { Button } from "@/components/ui/button";

export default function AdvocateSettingsPage() {
  const [reqAlerts, setReqAlerts] = React.useState(true);
  const [msgAlerts, setMsgAlerts] = React.useState(true);
  const [saved, setSaved] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [deleteAck, setDeleteAck] = React.useState(false);

  return (
    <div className="space-y-gutter-lg max-w-4xl">
      <PageHeader title="Account Settings" />

      {saved ? (
        <div role="status" className="p-3 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-2 font-body text-body-sm">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Notification preferences saved locally (demo UI).</span>
        </div>
      ) : null}

      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
        <h2 className="font-title text-title-md">Account &amp; Security</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md font-body text-body-sm">
          <div>
            <p className="font-label text-label-sm text-light-on-surface-variant">Email</p>
            <p className="font-medium">meera.deshmukh@example.in</p>
          </div>
          <div>
            <p className="font-label text-label-sm text-light-on-surface-variant">Mobile</p>
            <p className="font-medium">+91 98201 54321</p>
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
        <h2 className="font-title text-title-md">Notification Preferences</h2>
        <label className="flex items-center gap-2 font-body text-body-sm cursor-pointer">
          <input
            type="checkbox"
            checked={reqAlerts}
            onChange={(e) => setReqAlerts(e.target.checked)}
            className="rounded border-light-border text-light-primary focus:ring-accent"
          />
          <span>New legal request alerts</span>
        </label>
        <label className="flex items-center gap-2 font-body text-body-sm cursor-pointer">
          <input
            type="checkbox"
            checked={msgAlerts}
            onChange={(e) => setMsgAlerts(e.target.checked)}
            className="rounded border-light-border text-light-primary focus:ring-accent"
          />
          <span>Client message notifications</span>
        </label>
        <Button onClick={() => setSaved(true)}>Save Preferences</Button>
      </section>

      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-red-200 dark:border-red-900 space-y-gutter-sm">
        <h2 className="font-title text-title-md text-red-800 dark:text-red-300">
          Delete Account
        </h2>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Prototype confirmation only; no real account deletion occurs.
        </p>
        {deleteAck ? (
          <p className="font-label text-label-sm text-red-700">
            Prototype notice: Account deletion dialog acknowledged.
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
