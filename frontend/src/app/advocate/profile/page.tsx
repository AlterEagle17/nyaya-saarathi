"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Camera, CheckCircle2, Save, ShieldCheck } from "lucide-react";
import {
  DEFAULT_ADVOCATE_PROFILE,
  loadVerificationState,
  type AdvocatePublicProfile,
} from "@/features/advocate/portal-store";

const ADV_PROFILE_KEY = "ns_adv_profile_v1";

export default function AdvocatePublicProfilePage() {
  const [profile, setProfile] = useState<AdvocatePublicProfile>(DEFAULT_ADVOCATE_PROFILE);
  const [enrolmentNo, setEnrolmentNo] = useState("TN/1842/2018");
  const [verifiedLabel, setVerifiedLabel] = useState("Under Review");
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(ADV_PROFILE_KEY);
      if (raw) setProfile(JSON.parse(raw) as AdvocatePublicProfile);
    } catch {
      // Fallback
    }
    const ver = loadVerificationState();
    setEnrolmentNo(ver.enrolmentNo);
    setVerifiedLabel(
      ver.status === "verified" ? "Verification Approved (Demo)" : "Verification In Progress"
    );
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      window.localStorage.setItem(ADV_PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore
    }
    setSavedBanner(true);
  };

  const initials = profile.fullName
    .replace(/^Adv\.\s*/i, "")
    .split(" ")
    .map((p) => p[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-md p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="relative w-20 h-20 shrink-0">
            <span className="w-20 h-20 rounded-full bg-[#17212B] text-white font-display text-xl font-bold flex items-center justify-center">
              {initials || "AS"}
            </span>
            <label
              htmlFor="profile-photo-input"
              title="Upload profile photo"
              className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#315CFF] text-white hover:bg-[#17212B] border-2 border-white flex items-center justify-center cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span className="sr-only">Upload profile photo</span>
            </label>
            <input
              id="profile-photo-input"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setPhotoName(f.name);
              }}
            />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-2xl font-bold text-[#17212B]">
                {profile.fullName}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#C8E6A0] text-[#17212B] text-xs font-semibold inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> {verifiedLabel}
              </span>
            </div>
            <p className="text-sm text-slate-600 mt-1">
              {profile.city}, {profile.state} • {profile.experienceYears} • Enrolment {enrolmentNo}
            </p>
            {photoName && (
              <p className="text-xs text-[#315CFF] mt-1">Selected photo: {photoName}</p>
            )}
          </div>
        </div>

        <Link
          href="/advocate/verification"
          className="px-4 py-2 rounded border border-slate-200 bg-[#F6F5F0] hover:border-[#315CFF] text-xs font-semibold text-[#17212B] shrink-0 text-center"
        >
          Manage Verification
        </Link>
      </section>

      <form
        onSubmit={handleSave}
        className="bg-white border border-slate-200 rounded-md p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <h2 className="font-display text-lg font-semibold text-[#17212B]">
            Public Directory Details
          </h2>
          {savedBanner && (
            <span className="text-xs font-semibold text-[#315CFF] inline-flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Saved locally (Demo UI)
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Full Name"
            value={profile.fullName}
            onChange={(v) => setProfile({ ...profile, fullName: v })}
          />
          <Field
            label="Years of Practice"
            value={profile.experienceYears}
            onChange={(v) => setProfile({ ...profile, experienceYears: v })}
          />
          <Field
            label="City"
            value={profile.city}
            onChange={(v) => setProfile({ ...profile, city: v })}
          />
          <Field
            label="State"
            value={profile.state}
            onChange={(v) => setProfile({ ...profile, state: v })}
          />
          <Field
            label="Practice Areas"
            value={profile.practiceAreas}
            onChange={(v) => setProfile({ ...profile, practiceAreas: v })}
          />
          <Field
            label="Languages"
            value={profile.languages}
            onChange={(v) => setProfile({ ...profile, languages: v })}
          />
        </div>

        <Field
          label="Courts & Tribunals"
          value={profile.courts}
          onChange={(v) => setProfile({ ...profile, courts: v })}
        />

        <div>
          <label className="block text-xs font-medium text-[#17212B] mb-1">
            Professional Bio
          </label>
          <textarea
            rows={3}
            value={profile.bio}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
            className="w-full px-3 py-2 rounded bg-[#F6F5F0] border border-slate-200 text-sm"
          />
        </div>

        <Field
          label="Consultation Note"
          value={profile.consultationFeeNote}
          onChange={(v) => setProfile({ ...profile, consultationFeeNote: v })}
        />

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 rounded bg-[#315CFF] text-white hover:bg-[#17212B] text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <Save className="w-4 h-4" /> Save Public Profile
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-[#17212B] mb-1">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 rounded bg-[#F6F5F0] border border-slate-200 text-sm"
      />
    </div>
  );
}
