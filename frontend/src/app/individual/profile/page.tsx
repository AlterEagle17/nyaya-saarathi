"use client";

import * as React from "react";
import Link from "next/link";
import {
  DEFAULT_INDIVIDUAL_PROFILE,
  type IndividualProfileData,
} from "@/features/individual/portal-store";

const PROFILE_STORAGE_KEY = "ns_portal_profile_v1";

export default function IndividualProfilePage() {
  const [profile, setProfile] = React.useState<IndividualProfileData>(
    DEFAULT_INDIVIDUAL_PROFILE
  );
  const [draft, setDraft] = React.useState<IndividualProfileData>(
    DEFAULT_INDIVIDUAL_PROFILE
  );
  const [editing, setEditing] = React.useState(false);
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as IndividualProfileData;
        setProfile(parsed);
        setDraft(parsed);
      }
    } catch {
      // Fallback to default demo profile
    }
  }, []);

  const initials = React.useMemo(
    () =>
      profile.fullName
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase() || "AS",
    [profile.fullName]
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.fullName.trim() || !draft.email.trim()) {
      setErrorMessage("Full Name and Email Address are required.");
      return;
    }
    setErrorMessage(null);
    setProfile(draft);
    setEditing(false);
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage errors
    }
    setStatusMessage(
      "Demo preview: Profile changes saved locally in this browser session."
    );
  };

  const handleCancel = () => {
    setDraft(profile);
    setEditing(false);
    setErrorMessage(null);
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Photo & Account Info */}
        <section className="bg-white border border-ink/15 rounded-sm p-6 space-y-4 h-fit">
          <h1 className="font-display font-bold text-base text-ink">
            Profile Photo
          </h1>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-sm bg-ink text-ivory font-display font-bold text-xl flex items-center justify-center shrink-0">
              {initials}
            </div>
            <div className="space-y-2 text-xs">
              <label className="inline-block px-3 py-1.5 rounded-sm bg-cobalt text-white font-semibold cursor-pointer hover:bg-cobalt/90">
                <span>Change Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setStatusMessage(
                        `Demo preview: Selected "${file.name}". Photo upload requires Supabase Storage.`
                      );
                    }
                    e.target.value = "";
                  }}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={() =>
                  setStatusMessage(
                    "Demo preview: Avatar reset to initials placeholder."
                  )
                }
                className="block text-ink/65 hover:text-ink cursor-pointer"
              >
                Remove photo
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-ink/10 space-y-2 text-xs">
            <h2 className="font-display font-bold text-sm text-ink">
              Account Information
            </h2>
            <p className="flex justify-between">
              <span className="text-ink/60">Account ID</span>
              <span className="font-medium tabular-nums">NS-IND-88421</span>
            </p>
            <p className="flex justify-between">
              <span className="text-ink/60">Account Type</span>
              <span className="font-medium">Individual (Demo)</span>
            </p>
            <p className="flex justify-between">
              <span className="text-ink/60">Registered</span>
              <span className="font-medium">14 Nov 2026</span>
            </p>
            <p className="flex justify-between">
              <span className="text-ink/60">Email Status</span>
              <span className="px-1.5 py-0.5 rounded-sm bg-ivory border border-ink/15 text-ink font-semibold">
                Demo
              </span>
            </p>
            <p className="flex justify-between">
              <span className="text-ink/60">Mobile Status</span>
              <span className="px-1.5 py-0.5 rounded-sm bg-ivory border border-ink/15 text-ink font-semibold">
                Demo
              </span>
            </p>
            <div className="pt-2">
              <Link
                href="/individual/settings"
                className="text-xs font-semibold text-cobalt hover:underline"
              >
                Manage Account Settings →
              </Link>
            </div>
          </div>
        </section>

        {/* Personal Information Form */}
        <section className="lg:col-span-2 bg-white border border-ink/15 rounded-sm p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-ink/10 pb-4">
            <h2 className="font-display font-bold text-base text-ink">
              Personal Information
            </h2>
            {!editing ? (
              <button
                type="button"
                onClick={() => {
                  setEditing(true);
                  setStatusMessage(null);
                }}
                className="text-xs font-semibold text-cobalt hover:underline cursor-pointer"
              >
                Edit Profile
              </button>
            ) : null}
          </div>

          <div className="p-3 rounded-sm bg-ivory border border-ink/15 text-xs text-ink/75">
            Changing a verified email address or mobile number will require
            re-verification via OTP once Supabase Auth is connected.
          </div>

          {errorMessage ? (
            <p role="alert" className="text-xs font-medium text-red-700">
              {errorMessage}
            </p>
          ) : null}

          <form
            onSubmit={handleSave}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm"
          >
            <div>
              <label
                htmlFor="prof-name"
                className="block text-xs font-semibold text-ink mb-1"
              >
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                disabled={!editing}
                value={draft.fullName}
                onChange={(e) =>
                  setDraft({ ...draft, fullName: e.target.value })
                }
                className="w-full px-3 py-2 rounded-sm bg-ivory/40 border border-ink/15 text-ink disabled:opacity-75"
              />
            </div>

            <div>
              <label
                htmlFor="prof-email"
                className="block text-xs font-semibold text-ink mb-1"
              >
                Email Address
              </label>
              <input
                id="prof-email"
                type="email"
                disabled={!editing}
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                className="w-full px-3 py-2 rounded-sm bg-ivory/40 border border-ink/15 text-ink disabled:opacity-75"
              />
            </div>

            <div>
              <label
                htmlFor="prof-mobile"
                className="block text-xs font-semibold text-ink mb-1"
              >
                Mobile Number
              </label>
              <input
                id="prof-mobile"
                type="tel"
                disabled={!editing}
                value={draft.mobile}
                onChange={(e) => setDraft({ ...draft, mobile: e.target.value })}
                className="w-full px-3 py-2 rounded-sm bg-ivory/40 border border-ink/15 text-ink disabled:opacity-75"
              />
            </div>

            <div>
              <label
                htmlFor="prof-dob"
                className="block text-xs font-semibold text-ink mb-1"
              >
                Date of Birth
              </label>
              <input
                id="prof-dob"
                type="date"
                disabled={!editing}
                value={draft.dob}
                onChange={(e) => setDraft({ ...draft, dob: e.target.value })}
                className="w-full px-3 py-2 rounded-sm bg-ivory/40 border border-ink/15 text-ink disabled:opacity-75"
              />
            </div>

            <div>
              <label
                htmlFor="prof-gender"
                className="block text-xs font-semibold text-ink mb-1"
              >
                Gender (Optional)
              </label>
              <select
                id="prof-gender"
                disabled={!editing}
                value={draft.gender}
                onChange={(e) => setDraft({ ...draft, gender: e.target.value })}
                className="w-full px-3 py-2 rounded-sm bg-ivory/40 border border-ink/15 text-ink disabled:opacity-75"
              >
                <option>Male</option>
                <option>Female</option>
                <option>Prefer not to say</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="prof-pin"
                className="block text-xs font-semibold text-ink mb-1"
              >
                PIN Code
              </label>
              <input
                id="prof-pin"
                type="text"
                disabled={!editing}
                value={draft.pinCode}
                onChange={(e) =>
                  setDraft({ ...draft, pinCode: e.target.value })
                }
                className="w-full px-3 py-2 rounded-sm bg-ivory/40 border border-ink/15 text-ink tabular-nums disabled:opacity-75"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="prof-address"
                className="block text-xs font-semibold text-ink mb-1"
              >
                Address
              </label>
              <input
                id="prof-address"
                type="text"
                disabled={!editing}
                value={draft.address}
                onChange={(e) =>
                  setDraft({ ...draft, address: e.target.value })
                }
                className="w-full px-3 py-2 rounded-sm bg-ivory/40 border border-ink/15 text-ink disabled:opacity-75"
              />
            </div>

            <div>
              <label
                htmlFor="prof-city"
                className="block text-xs font-semibold text-ink mb-1"
              >
                City
              </label>
              <input
                id="prof-city"
                type="text"
                disabled={!editing}
                value={draft.city}
                onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                className="w-full px-3 py-2 rounded-sm bg-ivory/40 border border-ink/15 text-ink disabled:opacity-75"
              />
            </div>

            <div>
              <label
                htmlFor="prof-state"
                className="block text-xs font-semibold text-ink mb-1"
              >
                State
              </label>
              <input
                id="prof-state"
                type="text"
                disabled={!editing}
                value={draft.state}
                onChange={(e) => setDraft({ ...draft, state: e.target.value })}
                className="w-full px-3 py-2 rounded-sm bg-ivory/40 border border-ink/15 text-ink disabled:opacity-75"
              />
            </div>

            {editing ? (
              <div className="sm:col-span-2 pt-3 border-t border-ink/10 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-4 py-2 rounded-sm border border-ink/15 bg-white text-xs font-medium text-ink cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90 cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            ) : null}
          </form>
        </section>
      </div>
    </div>
  );
}
