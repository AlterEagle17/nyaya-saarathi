"use client";

import * as React from "react";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export default function IndividualProfilePage() {
  const [editing, setEditing] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [fullName, setFullName] = React.useState("Aarav Sharma");
  const [mobile, setMobile] = React.useState("+91 98200 12345");
  const [language, setLanguage] = React.useState("English");
  const [stateName, setStateName] = React.useState("Karnataka");
  const [district, setDistrict] = React.useState("Bengaluru Urban");
  const [city, setCity] = React.useState("Bengaluru");
  const [pin, setPin] = React.useState("560038");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setEditing(false);
    setSaved(true);
  };

  return (
    <div className="space-y-gutter-lg max-w-4xl">
      <PageHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/individual/dashboard" },
          { label: "My Profile" },
        ]}
        title="My Profile"
        badge={<StatusBadge label="90% Complete" tone="gold" />}
        actions={
          !editing ? (
            <Button variant="outline" onClick={() => setEditing(true)}>
              Edit Profile
            </Button>
          ) : null
        }
      />

      {saved ? (
        <div
          role="status"
          className="p-3 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-2 font-body text-body-sm"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Profile changes saved in this prototype session (demo only).</span>
        </div>
      ) : null}

      <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex items-center gap-gutter-md">
        <span className="w-12 h-12 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-headline text-title-md">
          AS
        </span>
        <div>
          <h2 className="font-headline text-title-lg">{fullName}</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Individual Account • Email Verified (Sample)
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-gutter-lg">
        <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
          <h3 className="font-title text-title-md">Personal Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="space-y-1.5">
              <label htmlFor="prof-name" className="block font-label text-label-sm">
                Full Name
              </label>
              <Input
                id="prof-name"
                disabled={!editing}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="prof-email" className="block font-label text-label-sm">
                Email Address
              </label>
              <Input id="prof-email" disabled value="aarav.sharma@example.in" />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="prof-mobile" className="block font-label text-label-sm">
                Mobile Number
              </label>
              <Input
                id="prof-mobile"
                disabled={!editing}
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="prof-lang" className="block font-label text-label-sm">
                Preferred Language
              </label>
              <Select
                id="prof-lang"
                disabled={!editing}
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option>English</option>
                <option>Hindi</option>
                <option>Marathi</option>
              </Select>
            </div>
          </div>
        </section>

        <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
          <h3 className="font-title text-title-md">Address Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="space-y-1.5">
              <label htmlFor="prof-state" className="block font-label text-label-sm">
                State
              </label>
              <Input
                id="prof-state"
                disabled={!editing}
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="prof-district" className="block font-label text-label-sm">
                District
              </label>
              <Input
                id="prof-district"
                disabled={!editing}
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="prof-city" className="block font-label text-label-sm">
                City
              </label>
              <Input
                id="prof-city"
                disabled={!editing}
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="prof-pin" className="block font-label text-label-sm">
                PIN Code
              </label>
              <Input
                id="prof-pin"
                disabled={!editing}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
              />
            </div>
          </div>
        </section>

        {editing ? (
          <div className="flex items-center justify-end gap-gutter-sm">
            <Button variant="outline" onClick={() => setEditing(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Changes</Button>
          </div>
        ) : null}
      </form>
    </div>
  );
}
