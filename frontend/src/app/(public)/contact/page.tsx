"use client";

import * as React from "react";
import { CheckCircle2, HelpCircle, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const FAQS = [
  {
    q: "Can I ask for formal legal advice here?",
    a: "The contact form is for general platform support. For case-specific review, please create an account and submit a legal request.",
  },
  {
    q: "How do advocates join Nyaya Saarathi?",
    a: "Advocates can register via Get Started and then complete Bar Council verification inside the Advocate portal.",
  },
  {
    q: "Where can I read general legal guides?",
    a: "Visit our Resources page anytime to search and browse educational guides without signing in.",
  },
];

export default function ContactPage() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [subject, setSubject] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="py-section-sm lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl space-y-section-sm">
        <div className="space-y-gutter-sm max-w-3xl">
          <span className="w-12 h-0.5 bg-accent rounded-full block" aria-hidden="true" />
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background dark:text-dark-on-background">
            Get in Touch
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Have a question about Nyaya Saarathi, advocate onboarding, or platform
            support? Send us a message using the form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 p-gutter-xl rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Send Us a Message
              </h2>
              <p className="mt-1 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Please share general platform inquiries here. Avoid including
                confidential case documents in this public form.
              </p>
            </div>

            {submitted ? (
              <div
                role="status"
                className="flex items-start gap-2.5 p-gutter-md rounded bg-emerald-50 border border-emerald-200 text-emerald-900 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-200"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-body text-body-sm">
                  Frontend demo preview: Your inquiry was recorded locally in this browser
                  session. Backend email/ticket dispatch is not connected yet.
                </p>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block font-label text-label-sm">
                    Name
                  </label>
                  <Input
                    id="contact-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block font-label text-label-sm">
                    Email
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="block font-label text-label-sm">
                  Subject
                </label>
                <Input
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Platform support, onboarding, or general query"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block font-label text-label-sm">
                  Message
                </label>
                <Textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe how we can assist..."
                />
              </div>

              <Button type="submit">Submit Message</Button>
            </form>
          </div>

          <div className="lg:col-span-5 space-y-gutter-lg">
            <div className="p-gutter-xl rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
              <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Contact Information
              </h2>
              <ul className="space-y-gutter-md font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                      Email
                    </p>
                    <p>[Official Support Email Placeholder]</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                      Phone
                    </p>
                    <p>[Official Phone Number Placeholder]</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                      Location
                    </p>
                    <p>[Registered Office Address Placeholder, India]</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="p-gutter-xl rounded-md bg-light-surface-container dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
              <div>
                <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Frequently Asked Contact Questions
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Quick answers before you reach out.
                </p>
              </div>
              <div className="space-y-gutter-md">
                {FAQS.map((faq) => (
                  <div key={faq.q} className="space-y-1">
                    <h3 className="flex items-center gap-1.5 font-title text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      <HelpCircle className="h-4 w-4 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
                      <span>{faq.q}</span>
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
