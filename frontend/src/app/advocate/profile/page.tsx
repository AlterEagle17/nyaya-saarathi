"use client";

import * as React from "react";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function AdvocateProfilePage() {
  const [editing, setEditing] = React.useState(false);
  const [previewOpen, setPreviewOpen] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [practiceAreas, setPracticeAreas] = React.useState(
    "Consumer Rights & Civil Litigation"
  );
  const [experience, setExperience] = React.useState("11 Years");
  const [languages, setLanguages] = React.useState("English, Hindi, Kannada");
  const [city, setCity] = React.useState("Bengaluru, Karnataka");
  const [bio, setBio] = React.useState(
    "Practicing advocate focusing on consumer protection, e-commerce disputes, and civil advisory."
  );

  return (
    <div className="space-y-gutter-lg max-w-4xl">
      <PageHeader
        title="My Public Profile"
        badge={<StatusBadge label="85% Complete" tone="gold" />}
        actions={
          <>
            <Button variant="outline" onClick={() => setPreviewOpen(true)}>
              Preview Public Profile
            </Button>
            {!editing ? (
              <Button onClick={() => setEditing(true)}>Edit Profile</Button>
            ) : null}
          </>
        }
      />

      {saved ? (
        <div role="status" className="p-3 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-2 font-body text-body-sm">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Public profile draft updated locally (demo UI).</span>
        </div>
      ) : null}

      <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="w-12 h-12 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-headline text-title-md">
            MD
          </span>
          <div>
            <h2 className="font-headline text-title-lg">Adv. Meera Deshmukh</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {practiceAreas} • {city}
            </p>
          </div>
        </div>
        <StatusBadge label="Pending Admin Verification" tone="warning" />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setEditing(false);
          setSaved(true);
        }}
        className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md"
      >
        <h3 className="font-title text-title-md">
          Public Practice Details (Visible to Individuals Once Verified)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div className="space-y-1.5">
            <label htmlFor="adv-p-areas" className="block font-label text-label-sm">
              Practice Areas
            </label>
            <Input
              id="adv-p-areas"
              disabled={!editing}
              value={practiceAreas}
              onChange={(e) => setPracticeAreas(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="adv-p-exp" className="block font-label text-label-sm">
              Years of Experience
            </label>
            <Input
              id="adv-p-exp"
              disabled={!editing}
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="adv-p-lang" className="block font-label text-label-sm">
              Languages Spoken
            </label>
            <Input
              id="adv-p-lang"
              disabled={!editing}
              value={languages}
              onChange={(e) => setLanguages(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="adv-p-city" className="block font-label text-label-sm">
              Office City
            </label>
            <Input
              id="adv-p-city"
              disabled={!editing}
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="adv-p-bio" className="block font-label text-label-sm">
            Professional Biography
          </label>
          <Textarea
            id="adv-p-bio"
            rows={4}
            disabled={!editing}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </div>

        <p className="font-body text-label-sm text-light-on-surface-variant">
          Note: Private account credentials and sensitive enrollment numbers are never
          displayed on your public profile.
        </p>

        {editing ? (
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setEditing(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Changes</Button>
          </div>
        ) : null}
      </form>

      <Dialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="Public Profile Preview"
        description="Visible in client search only after Admin verification approval."
      >
        <div className="space-y-2 font-body text-body-sm">
          <p className="font-title text-title-md">Adv. Meera Deshmukh</p>
          <p>
            <strong>Practice:</strong> {practiceAreas}
          </p>
          <p>
            <strong>Experience:</strong> {experience} • <strong>City:</strong> {city}
          </p>
          <p>
            <strong>Languages:</strong> {languages}
          </p>
          <p className="text-light-on-surface-variant">{bio}</p>
        </div>
      </Dialog>
    </div>
  );
}
