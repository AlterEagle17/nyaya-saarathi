"use client";

import * as React from "react";
import Link from "next/link";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import {
  DEFAULT_INDIVIDUAL_SETTINGS,
  type IndividualSettingsData,
} from "@/features/individual/portal-store";

const SETTINGS_STORAGE_KEY = "ns_portal_settings_v1";

export default function IndividualSettingsPage() {
  const [settings, setSettings] = React.useState<IndividualSettingsData>(
    DEFAULT_INDIVIDUAL_SETTINGS
  );
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (raw) {
        setSettings(JSON.parse(raw) as IndividualSettingsData);
      }
    } catch {
      // Fallback
    }
  }, []);

  const updateSettings = (patch: Partial<IndividualSettingsData>) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
    setStatusMessage(
      "Demo preview: Preference updated locally in this browser session."
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 text-ink">
      {statusMessage ? (
        <p
          role="status"
          className="px-4 py-2.5 rounded-sm bg-lime/40 border border-ink/15 text-xs font-medium text-ink"
        >
          {statusMessage}
        </p>
      ) : null}

      {/* A. Security & Password */}
      <section className="bg-white border border-ink/15 rounded-sm p-6 space-y-4">
        <h1 className="font-display font-bold text-base text-ink border-b border-ink/10 pb-3">
          A. Security &amp; Password
        </h1>
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <div>
            <p className="font-medium text-ink">Password</p>
            <p className="text-xs text-ink/60">
              Managed through Supabase Auth (Demo Preview)
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/forgot-password"
              className="px-3 py-1.5 rounded-sm border border-ink/15 text-xs font-medium text-ink hover:border-cobalt"
            >
              Forgot Password
            </Link>
            <Link
              href="/reset-password"
              className="px-3 py-1.5 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90"
            >
              Change Password
            </Link>
          </div>
        </div>

        <div className="pt-3 border-t border-ink/10 flex flex-wrap items-center justify-between gap-3 text-sm">
          <div>
            <p className="font-medium text-ink">Active Sessions</p>
            <p className="text-xs text-ink/60">
              Current browser session (Demo Preview)
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setStatusMessage(
                "Demo preview: Session revocation requires Supabase Auth backend integration."
              )
            }
            className="px-3 py-1.5 rounded-sm border border-ink/15 text-xs font-medium text-ink hover:border-cobalt cursor-pointer"
          >
            Sign out from other devices
          </button>
        </div>
      </section>

      {/* B. Notification Preferences */}
      <section className="bg-white border border-ink/15 rounded-sm p-6 space-y-3">
        <h2 className="font-display font-bold text-base text-ink border-b border-ink/10 pb-3">
          B. Notification Preferences (Demo)
        </h2>
        {(
          [
            ["inAppNotifications", "In-app notifications"],
            ["emailNotifications", "Email notifications"],
            ["requestStatusAlerts", "Request status alerts"],
            ["advocateResponses", "Advocate responses"],
            ["messageAlerts", "Message alerts"],
          ] as const
        ).map(([key, label]) => (
          <label
            key={key}
            className="flex items-center justify-between py-1.5 text-sm cursor-pointer"
          >
            <span>{label}</span>
            <input
              type="checkbox"
              checked={settings[key]}
              onChange={(e) => updateSettings({ [key]: e.target.checked })}
              className="w-4 h-4 accent-cobalt"
            />
          </label>
        ))}
      </section>

      {/* C. Privacy & Data */}
      <section className="bg-white border border-ink/15 rounded-sm p-6 space-y-3 text-sm">
        <h2 className="font-display font-bold text-base text-ink border-b border-ink/10 pb-3">
          C. Privacy &amp; Data
        </h2>
        <div className="flex items-center justify-between py-1">
          <span>Profile visibility</span>
          <span className="text-xs font-medium text-ink/70">
            Shared only on explicit request
          </span>
        </div>
        <div className="flex items-center justify-between py-1">
          <span>Document-sharing permissions</span>
          <span className="text-xs font-medium text-ink/70">
            Explicit consent required
          </span>
        </div>
        <div className="pt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() =>
              setStatusMessage(
                "Demo preview: Data export requests will be processed by Database Service once connected."
              )
            }
            className="px-3.5 py-2 rounded-sm border border-ink/15 text-xs font-medium text-ink hover:border-cobalt cursor-pointer"
          >
            Request Data Export
          </button>
          <button
            type="button"
            onClick={() => setDeleteDialogOpen(true)}
            className="px-3.5 py-2 rounded-sm border border-ink/15 text-xs font-medium text-ink/75 hover:text-ink cursor-pointer"
          >
            Request Account Deletion
          </button>
        </div>
      </section>

      {/* D. Preferences */}
      <section className="bg-white border border-ink/15 rounded-sm p-6 space-y-4">
        <h2 className="font-display font-bold text-base text-ink border-b border-ink/10 pb-3">
          D. Preferences (Demo)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label
              htmlFor="pref-lang"
              className="block font-semibold text-ink mb-1"
            >
              Language
            </label>
            <select
              id="pref-lang"
              value={settings.language}
              onChange={(e) => updateSettings({ language: e.target.value })}
              className="w-full px-3 py-2 rounded-sm bg-ivory/40 border border-ink/15"
            >
              <option>English (India)</option>
              <option>Hindi</option>
              <option>Marathi</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="pref-date"
              className="block font-semibold text-ink mb-1"
            >
              Date Format
            </label>
            <select
              id="pref-date"
              value={settings.dateFormat}
              onChange={(e) => updateSettings({ dateFormat: e.target.value })}
              className="w-full px-3 py-2 rounded-sm bg-ivory/40 border border-ink/15"
            >
              <option>DD MMM YYYY</option>
              <option>DD/MM/YYYY</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="pref-theme"
              className="block font-semibold text-ink mb-1"
            >
              Theme
            </label>
            <select
              id="pref-theme"
              value={settings.theme}
              onChange={(e) => updateSettings({ theme: e.target.value })}
              className="w-full px-3 py-2 rounded-sm bg-ivory/40 border border-ink/15"
            >
              <option>Light Theme</option>
              <option>Dark Theme</option>
              <option>System Theme</option>
            </select>
          </div>
        </div>
      </section>

      {/* E. About & Support */}
      <section className="bg-white border border-ink/15 rounded-sm p-6 space-y-3 text-xs">
        <h2 className="font-display font-bold text-base text-ink border-b border-ink/10 pb-3">
          E. About &amp; Support
        </h2>
        <div className="flex flex-wrap gap-4 text-cobalt font-semibold">
          <Link href="/about" className="hover:underline">
            About Nyaya Saarathi
          </Link>
          <Link href="/resources" className="hover:underline">
            Help Centre
          </Link>
          <Link href="/contact" className="hover:underline">
            Contact Support
          </Link>
        </div>
      </section>

      <ConfirmDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={() =>
          setStatusMessage(
            "Demo preview: Account deletion was not executed. Server-side authorization is required."
          )
        }
        title="Request Account Deletion"
        description="Account deletion is irreversible once connected to Supabase Auth. In this frontend demo, no account data is deleted."
        confirmLabel="Acknowledge (Demo)"
        cancelLabel="Cancel"
        danger
      />
    </div>
  );
}
