"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, Clock } from "lucide-react";
import {
  DEFAULT_ADVOCATE_CASES,
  loadAdvocateCases,
  type AdvocateCaseItem,
} from "@/features/advocate/portal-store";

interface DaySlot {
  day: string;
  enabled: boolean;
  window: string;
}

const DEFAULT_SLOTS: DaySlot[] = [
  { day: "Monday", enabled: true, window: "10:00 AM – 06:00 PM" },
  { day: "Tuesday", enabled: true, window: "10:00 AM – 06:00 PM" },
  { day: "Wednesday", enabled: true, window: "10:00 AM – 06:00 PM" },
  { day: "Thursday", enabled: true, window: "10:00 AM – 06:00 PM" },
  { day: "Friday", enabled: true, window: "10:00 AM – 05:00 PM" },
  { day: "Saturday", enabled: true, window: "10:30 AM – 01:30 PM" },
];

const ADV_AVAIL_KEY = "ns_adv_availability_v1";

export default function AdvocateAvailabilityPage() {
  const [acceptingRequests, setAcceptingRequests] = useState(true);
  const [slots, setSlots] = useState<DaySlot[]>(DEFAULT_SLOTS);
  const [cases, setCases] = useState<AdvocateCaseItem[]>(DEFAULT_ADVOCATE_CASES);
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    setCases(loadAdvocateCases());
    try {
      const raw = window.localStorage.getItem(ADV_AVAIL_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { acceptingRequests?: boolean; slots?: DaySlot[] };
        if (typeof parsed.acceptingRequests === "boolean") {
          setAcceptingRequests(parsed.acceptingRequests);
        }
        if (Array.isArray(parsed.slots) && parsed.slots.length > 0) {
          setSlots(parsed.slots);
        }
      }
    } catch {
      // Fallback
    }
  }, []);

  const handleSave = () => {
    try {
      window.localStorage.setItem(
        ADV_AVAIL_KEY,
        JSON.stringify({ acceptingRequests, slots })
      );
    } catch {
      // Ignore
    }
    setSavedBanner(true);
  };

  const toggleDay = (day: string) => {
    setSlots((prev) =>
      prev.map((s) => (s.day === day ? { ...s, enabled: !s.enabled } : s))
    );
    setSavedBanner(false);
  };

  const updateWindow = (day: string, val: string) => {
    setSlots((prev) =>
      prev.map((s) => (s.day === day ? { ...s, window: val } : s))
    );
    setSavedBanner(false);
  };

  const upcomingHearings = cases.flatMap((c) =>
    c.hearings.map((h) => ({ ...h, caseId: c.id, caseTitle: c.title }))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#17212B]">
            Availability &amp; Schedule
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Configure weekly consultation hours and review upcoming court/tribunal hearings.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          className="px-4 py-2 rounded bg-[#315CFF] text-white hover:bg-[#17212B] text-xs font-semibold shrink-0 transition-colors"
        >
          Save Schedule
        </button>
      </div>

      {savedBanner && (
        <div className="p-3 rounded bg-[#C8E6A0]/40 border border-[#C8E6A0] text-xs font-semibold text-[#17212B] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> Schedule preferences saved locally (Demo UI).
        </div>
      )}

      <section className="bg-white border border-slate-200 rounded-md p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-base font-semibold text-[#17212B]">
            Accepting New Stage 1 Consultation Requests
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Controls whether individuals can send new Stage 1 conversation requests to your profile.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 cursor-pointer shrink-0">
          <input
            type="checkbox"
            checked={acceptingRequests}
            onChange={(e) => {
              setAcceptingRequests(e.target.checked);
              setSavedBanner(false);
            }}
            className="rounded border-slate-300 text-[#315CFF]"
          />
          <span className="text-xs font-semibold text-[#17212B]">
            {acceptingRequests ? "Accepting Requests" : "Paused"}
          </span>
        </label>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-md p-5 space-y-3">
          <h2 className="font-display text-base font-semibold text-[#17212B] flex items-center gap-2 border-b border-slate-200 pb-2">
            <Clock className="w-4 h-4 text-[#315CFF]" /> Weekly Consultation Hours
          </h2>
          <div className="divide-y divide-slate-200">
            {slots.map((slot) => (
              <div
                key={slot.day}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <label className="inline-flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={slot.enabled}
                    onChange={() => toggleDay(slot.day)}
                    className="rounded border-slate-300 text-[#315CFF]"
                  />
                  <span className="text-sm font-semibold text-[#17212B] w-24">{slot.day}</span>
                </label>
                <input
                  type="text"
                  value={slot.window}
                  disabled={!slot.enabled}
                  onChange={(e) => updateWindow(slot.day, e.target.value)}
                  className="px-3 py-1.5 rounded bg-[#F6F5F0] border border-slate-200 text-xs tabular-nums disabled:opacity-50 sm:w-56"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-md p-5 space-y-3">
          <h2 className="font-display text-base font-semibold text-[#17212B] flex items-center gap-2 border-b border-slate-200 pb-2">
            <Calendar className="w-4 h-4 text-[#315CFF]" /> Upcoming Hearings
          </h2>
          {upcomingHearings.length === 0 ? (
            <p className="text-sm text-slate-500">No upcoming hearings scheduled.</p>
          ) : (
            <div className="space-y-3">
              {upcomingHearings.map((h) => (
                <Link
                  key={`${h.caseId}-${h.date}`}
                  href={`/advocate/cases/${h.caseId}`}
                  className="block p-3.5 rounded bg-[#F6F5F0] border border-slate-200 hover:border-[#315CFF] space-y-1 transition-colors"
                >
                  <p className="text-xs font-semibold text-[#315CFF] tabular-nums">{h.date}</p>
                  <p className="text-sm font-semibold text-[#17212B]">{h.title}</p>
                  <p className="text-xs text-slate-600">
                    {h.caseId} • {h.forum}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
