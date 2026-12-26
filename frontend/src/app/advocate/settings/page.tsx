"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Save } from "lucide-react";

interface AdvocateSettingsState {
  stage1Alerts: boolean;
  stage1ConfirmGuard: boolean;
  hearingReminders: boolean;
  email: string;
  chambersAddress: string;
}

const DEFAULT_SETTINGS: AdvocateSettingsState = {
  stage1Alerts: true,
  stage1ConfirmGuard: true,
  hearingReminders: true,
  email: "adv.aarav.sharma@chennailegal.in",
  chambersAddress: "No. 14, Luz Church Road, Mylapore, Chennai – 600004",
};

const ADV_SETTINGS_KEY = "ns_adv_settings_v1";

export default function AdvocateSettingsPage() {
  const [settings, setSettings] = useState<AdvocateSettingsState>(DEFAULT_SETTINGS);
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(ADV_SETTINGS_KEY);
      if (raw) setSettings(JSON.parse(raw) as AdvocateSettingsState);
    } catch {
      // Fallback
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      window.localStorage.setItem(ADV_SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Ignore
    }
    setSavedBanner(true);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17212B]">Settings</h1>
        <p className="text-sm text-slate-600 mt-1">
          Manage workflow safeguards, notification preferences, and chambers contact details.
        </p>
      </div>

      {savedBanner && (
        <div className="p-3 rounded bg-[#C8E6A0]/40 border border-[#C8E6A0] text-xs font-semibold text-[#17212B] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> Settings saved locally (Demo UI).
        </div>
      )}

      <section className="bg-white border border-slate-200 rounded-md p-5 sm:p-6 space-y-4">
        <h2 className="font-display text-lg font-semibold text-[#17212B] border-b border-slate-200 pb-2">
          Notification &amp; Workflow Preferences
        </h2>

        <label className="flex items-center justify-between gap-4 cursor-pointer">
          <span className="text-sm text-[#17212B]">
            Email &amp; SMS alerts for new Stage 1 conversation requests
          </span>
          <input
            type="checkbox"
            checked={settings.stage1Alerts}
            onChange={(e) => {
              setSettings({ ...settings, stage1Alerts: e.target.checked });
              setSavedBanner(false);
            }}
            className="rounded border-slate-300 text-[#315CFF]"
          />
        </label>

        <label className="flex items-center justify-between gap-4 cursor-pointer">
          <span className="text-sm text-[#17212B]">
            Require confirmation dialog before Stage 1 or Stage 2 rejection
          </span>
          <input
            type="checkbox"
            checked={settings.stage1ConfirmGuard}
            onChange={(e) => {
              setSettings({ ...settings, stage1ConfirmGuard: e.target.checked });
              setSavedBanner(false);
            }}
            className="rounded border-slate-300 text-[#315CFF]"
          />
        </label>

        <label className="flex items-center justify-between gap-4 cursor-pointer">
          <span className="text-sm text-[#17212B]">
            Hearing reminders 48 hours prior via email
          </span>
          <input
            type="checkbox"
            checked={settings.hearingReminders}
            onChange={(e) => {
              setSettings({ ...settings, hearingReminders: e.target.checked });
              setSavedBanner(false);
            }}
            className="rounded border-slate-300 text-[#315CFF]"
          />
        </label>
      </section>

      <section className="bg-white border border-slate-200 rounded-md p-5 sm:p-6 space-y-4">
        <h2 className="font-display text-lg font-semibold text-[#17212B] border-b border-slate-200 pb-2">
          Security &amp; Chambers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="s-email" className="block text-xs font-medium text-[#17212B] mb-1">
              Registered Email
            </label>
            <input
              id="s-email"
              type="email"
              value={settings.email}
              onChange={(e) => {
                setSettings({ ...settings, email: e.target.value });
                setSavedBanner(false);
              }}
              className="w-full px-3 py-2 rounded bg-[#F6F5F0] border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label htmlFor="s-chambers" className="block text-xs font-medium text-[#17212B] mb-1">
              Chambers Address
            </label>
            <input
              id="s-chambers"
              type="text"
              value={settings.chambersAddress}
              onChange={(e) => {
                setSettings({ ...settings, chambersAddress: e.target.value });
                setSavedBanner(false);
              }}
              className="w-full px-3 py-2 rounded bg-[#F6F5F0] border border-slate-200 text-sm"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 rounded bg-[#315CFF] text-white hover:bg-[#17212B] text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <Save className="w-4 h-4" /> Save Settings
          </button>
        </div>
      </section>
    </form>
  );
}
