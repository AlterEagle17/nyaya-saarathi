"use client";

import * as React from "react";
import { ArrowRight, CheckCircle2, HelpCircle, Mail, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils/cn";

type FieldKey = "name" | "email" | "subject" | "message";

type FormValues = Record<FieldKey, string>;
type FormErrors = Partial<Record<FieldKey, string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ERROR_MESSAGES: Record<FieldKey, string> = {
  name: "Please enter your full name.",
  email: "Please enter a valid email address.",
  subject: "Please enter a subject for your inquiry.",
  message: "Please write a message before submitting.",
};

const FAQS = [
  {
    number: "01",
    question: "Can I ask for formal legal advice here?",
    answer:
      "The contact form is for general platform support. For case-specific review, please create an account and submit a legal request.",
  },
  {
    number: "02",
    question: "How do advocates join Nyaya Saarathi?",
    answer:
      "Advocates can use the Get Started entry point or send an onboarding inquiry using the subject line above.",
  },
  {
    number: "03",
    question: "Where can I read general legal guides?",
    answer:
      "Visit our Resources page anytime to search and browse educational guides without signing in.",
  },
];

function validateSingleField(key: FieldKey, value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return ERROR_MESSAGES[key];
  if (key === "email" && !EMAIL_REGEX.test(trimmed)) {
    return ERROR_MESSAGES.email;
  }
  return undefined;
}

export default function ContactPage() {
  const [values, setValues] = React.useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [submitted, setSubmitted] = React.useState(false);

  const nameRef = React.useRef<HTMLInputElement>(null);
  const emailRef = React.useRef<HTMLInputElement>(null);
  const subjectRef = React.useRef<HTMLInputElement>(null);
  const messageRef = React.useRef<HTMLTextAreaElement>(null);

  const handleFieldChange = (key: FieldKey, nextValue: string) => {
    setValues((prev) => ({ ...prev, [key]: nextValue }));
    if (errors[key]) {
      const nextError = validateSingleField(key, nextValue);
      setErrors((prev) => {
        if (!nextError) {
          const copy = { ...prev };
          delete copy[key];
          return copy;
        }
        return { ...prev, [key]: nextError };
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const fieldOrder: FieldKey[] = ["name", "email", "subject", "message"];
    const nextErrors: FormErrors = {};
    let firstInvalidKey: FieldKey | null = null;

    for (const key of fieldOrder) {
      const err = validateSingleField(key, values[key]);
      if (err) {
        nextErrors[key] = err;
        if (!firstInvalidKey) firstInvalidKey = key;
      }
    }

    if (firstInvalidKey) {
      setErrors(nextErrors);
      setSubmitted(false);
      const refMap: Record<FieldKey, HTMLInputElement | HTMLTextAreaElement | null> = {
        name: nameRef.current,
        email: emailRef.current,
        subject: subjectRef.current,
        message: messageRef.current,
      };
      refMap[firstInvalidKey]?.focus();
      return;
    }

    setErrors({});
    setSubmitted(true);
    setValues(INITIAL_VALUES);
  };

  const inputBaseClass =
    "w-full h-11 rounded-sm bg-ivory px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors";

  return (
    <div>
      {/* Section 1 — Contact Hero */}
      <section className="pt-14 pb-14 lg:pt-20 lg:pb-16 border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8 flex flex-col items-start gap-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-lime text-ink">
                <span className="w-1.5 h-1.5 rounded-sm bg-ink shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">
                  Contact Us
                </span>
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] tracking-[-0.03em] text-ink text-balance">
                Get in Touch
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-ink/75 max-w-2xl text-pretty">
                Have a question about Nyaya Saarathi, advocate onboarding, or platform
                support? Send us a message using the form below.
              </p>
            </div>

            <div className="lg:col-span-4 lg:pb-1">
              <div className="border-l-2 border-cobalt pl-4 py-1 flex flex-col gap-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-cobalt">
                  Public Inquiry Desk
                </span>
                <p className="text-xs sm:text-sm text-ink/70 leading-relaxed">
                  For general platform support and onboarding questions. Sign in to
                  submit confidential legal requests.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — Contact Form and Contact Information */}
      <section className="py-14 lg:py-20 border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column — Send Us a Message */}
            <div className="lg:col-span-7 bg-ivory border border-ink/20 rounded-sm p-6 sm:p-10 flex flex-col gap-7">
              <div className="flex flex-col gap-2 pb-5 border-b border-ink/15">
                <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.02em] text-ink">
                  Send Us a Message
                </h2>
                <p className="text-sm text-ink/75 leading-relaxed">
                  Please share general platform inquiries here. Avoid including
                  confidential case documents in this public form.
                </p>
              </div>

              {submitted ? (
                <div
                  id="contact-success-banner"
                  role="status"
                  className="p-4 rounded-sm bg-lime/45 border border-ink/20 flex items-start gap-3"
                >
                  <CheckCircle2
                    className="h-5 w-5 text-ink shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-medium text-ink leading-relaxed">
                    Thank you for your inquiry. This form preview has recorded your
                    message locally.
                  </p>
                </div>
              ) : null}

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-semibold uppercase tracking-[0.06em] text-ink"
                    >
                      Name{" "}
                      <span className="text-cobalt" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      ref={nameRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={values.name}
                      onChange={(e) => handleFieldChange("name", e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={errors.name ? "true" : undefined}
                      aria-describedby={errors.name ? "error-contact-name" : undefined}
                      className={cn(
                        inputBaseClass,
                        errors.name
                          ? "border border-cobalt ring-1 ring-cobalt"
                          : "border border-ink/25"
                      )}
                    />
                    {errors.name ? (
                      <p
                        id="error-contact-name"
                        className="text-xs font-medium text-cobalt"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-semibold uppercase tracking-[0.06em] text-ink"
                    >
                      Email{" "}
                      <span className="text-cobalt" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      ref={emailRef}
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(e) => handleFieldChange("email", e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={errors.email ? "true" : undefined}
                      aria-describedby={errors.email ? "error-contact-email" : undefined}
                      className={cn(
                        inputBaseClass,
                        errors.email
                          ? "border border-cobalt ring-1 ring-cobalt"
                          : "border border-ink/25"
                      )}
                    />
                    {errors.email ? (
                      <p
                        id="error-contact-email"
                        className="text-xs font-medium text-cobalt"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="text-xs font-semibold uppercase tracking-[0.06em] text-ink"
                  >
                    Subject{" "}
                    <span className="text-cobalt" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    ref={subjectRef}
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={(e) => handleFieldChange("subject", e.target.value)}
                    placeholder="How can we help?"
                    aria-invalid={errors.subject ? "true" : undefined}
                    aria-describedby={
                      errors.subject ? "error-contact-subject" : undefined
                    }
                    className={cn(
                      inputBaseClass,
                      errors.subject
                        ? "border border-cobalt ring-1 ring-cobalt"
                        : "border border-ink/25"
                    )}
                  />
                  {errors.subject ? (
                    <p
                      id="error-contact-subject"
                      className="text-xs font-medium text-cobalt"
                    >
                      {errors.subject}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-semibold uppercase tracking-[0.06em] text-ink"
                  >
                    Message{" "}
                    <span className="text-cobalt" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(e) => handleFieldChange("message", e.target.value)}
                    placeholder="Write your message here..."
                    aria-invalid={errors.message ? "true" : undefined}
                    aria-describedby={
                      errors.message ? "error-contact-message" : undefined
                    }
                    className={cn(
                      "w-full rounded-sm bg-ivory px-3.5 py-3 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors resize-y",
                      errors.message
                        ? "border border-cobalt ring-1 ring-cobalt"
                        : "border border-ink/25"
                    )}
                  />
                  {errors.message ? (
                    <p
                      id="error-contact-message"
                      className="text-xs font-medium text-cobalt"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt transition-colors cursor-pointer"
                  >
                    <span>Submit Message</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </div>

            {/* Right Column — Contact Information */}
            <aside className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-ink text-ivory rounded-sm border border-ink p-6 sm:p-10 flex flex-col gap-8">
                <div className="flex flex-col gap-2 pb-5 border-b border-ivory/15">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-lime">
                    Platform Channels
                  </span>
                  <h2 className="font-display font-semibold text-2xl tracking-[-0.02em] text-ivory">
                    Contact Information
                  </h2>
                </div>

                <div className="flex flex-col gap-6">
                  <div className="flex items-start gap-4">
                    <span className="w-10 h-10 rounded-sm bg-ivory/10 border border-ivory/15 text-lime flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-semibold uppercase tracking-[0.06em] text-ivory/65">
                        Email
                      </span>
                      <span className="text-sm sm:text-base text-ivory break-words">
                        [Official Support Email Placeholder]
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="w-10 h-10 rounded-sm bg-ivory/10 border border-ivory/15 text-lime flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-semibold uppercase tracking-[0.06em] text-ivory/65">
                        Phone
                      </span>
                      <span className="text-sm sm:text-base text-ivory break-words">
                        [Official Phone Number Placeholder]
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="w-10 h-10 rounded-sm bg-ivory/10 border border-ivory/15 text-lime flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-semibold uppercase tracking-[0.06em] text-ivory/65">
                        Location
                      </span>
                      <span className="text-sm sm:text-base text-ivory break-words">
                        [Registered Office Address Placeholder, India]
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 3 — Frequently Asked Contact Questions */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-10">
          <div className="flex flex-col gap-2.5 max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt">
              Common Questions
            </span>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ink text-balance">
              Frequently Asked Contact Questions
            </h2>
            <p className="text-sm sm:text-base text-ink/75">
              Quick answers before you reach out.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {FAQS.map((faq) => (
              <article
                key={faq.number}
                className="h-full flex flex-col gap-4 p-7 rounded-sm bg-ivory border border-ink/20"
              >
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-sm bg-ink text-ivory flex items-center justify-center shrink-0">
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-display font-bold text-sm text-cobalt">
                    {faq.number}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-lg text-ink leading-snug">
                  {faq.question}
                </h3>
                <p className="text-sm text-ink/75 leading-relaxed">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
