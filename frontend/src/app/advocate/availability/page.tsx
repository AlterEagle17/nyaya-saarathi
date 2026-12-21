"use client";

import * as React from "react";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const INITIAL_SLOTS = [
  { day: "Monday", enabled: true, hours: "10:00 AM – 06:00 PM IST" },
  { day: "Tuesday", enabled: true, hours: "10:00 AM – 06:00 PM IST" },
  { day: "Wednesday", enabled: true, hours: "10:00 AM – 06:00 PM IST" },
  { day: "Thursday", enabled: true, hours: "10:00 AM – 06:00 PM IST" },
  { day: "Friday", enabled: true, hours: "10:00 AM – 05:00 PM IST" },
  { day: "Saturday", enabled: false, hours: "Unavailable" },
];

export default function AdvocateAvailabilityPage() {
  const [slots, setSlots] = React.useState(INITIAL_SLOTS);
  const [saved, setSaved] = React.useState(false);

  return (
    <div className="space-y-gutter-lg max-w-4xl">
      <PageHeader
        title="Availability & Schedule"
        actions={<Button onClick={() => setSaved(true)}>Save Availability</Button>}
      />

      {saved ? (
        <div role="status" className="p-3 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-2 font-body text-body-sm">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Weekly availability updated locally (demo UI).</span>
        </div>
      ) : null}

      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
        <h2 className="font-title text-title-md">Weekly Consultation Hours</h2>
        <div className="space-y-gutter-sm">
          {slots.map((slot, idx) => (
            <div
              key={slot.day}
              className="p-3 rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
            >
              <label className="inline-flex items-center gap-2.5 font-title text-label-lg cursor-pointer">
                <input
                  type="checkbox"
                  checked={slot.enabled}
                  onChange={(e) =>
                    setSlots((prev) =>
                      prev.map((s, i) =>
                        i === idx
                          ? {
                              ...s,
                              enabled: e.target.checked,
                              hours: e.target.checked ? "10:00 AM – 06:00 PM IST" : "Unavailable",
                            }
                          : s
                      )
                    )
                  }
                  className="rounded border-light-border text-light-primary focus:ring-accent"
                />
                <span>{slot.day}</span>
              </label>
              <Input
                className="sm:max-w-xs"
                aria-label={`${slot.day} hours`}
                disabled={!slot.enabled}
                value={slot.hours}
                onChange={(e) =>
                  setSlots((prev) =>
                    prev.map((s, i) => (i === idx ? { ...s, hours: e.target.value } : s))
                  )
                }
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
