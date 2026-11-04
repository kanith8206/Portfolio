"use client";

import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SocialLinks } from "./SocialLinks";

type Status = "idle" | "sending" | "success" | "error";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMPTY: FormState = { name: "", email: "", subject: "", message: "" };

function validate(form: FormState): Partial<Record<keyof FormState, string>> {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your name (at least 2 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (form.subject.trim().length < 3) errors.subject = "Please add a subject (at least 3 characters).";
  if (form.message.trim().length < 10)
    errors.message = "Your message is a little short — at least 10 characters, please.";
  else if (form.message.trim().length > 2000)
    errors.message = "Please keep the message under 2000 characters.";
  return errors;
}

export function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string>("");

  const update = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (status === "error" || status === "success") setStatus("idle");
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setServerError(data.error || "Something went wrong while sending your message.");
        setStatus("error");
        return;
      }
      setStatus("success");
      setForm(EMPTY);
    } catch {
      setServerError("Network error — please check your connection and try again.");
      setStatus("error");
    }
  };

  return (
    <section id="contact" aria-label="Contact" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build something <span className="text-primary">meaningful.</span>
            </>
          }
          description="Have an opportunity, an idea, or just a question? My inbox is always open."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: contact details */}
          <div className="lg:col-span-5">
            <Reveal>
              <ul className="space-y-4">
                <ContactRow
                  Icon={Mail}
                  label="Email"
                  value={profile.email}
                  href={`mailto:${profile.email}`}
                />
                <ContactRow
                  Icon={Phone}
                  label="Phone"
                  value={profile.phone}
                  href={profile.phoneHref}
                />
                <ContactRow Icon={MapPin} label="Location" value={profile.location} />
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 rounded-2xl border border-border bg-card p-6">
                <h3 className="font-display text-sm font-semibold text-foreground">
                  Find me online
                </h3>
                <SocialLinks className="mt-4" />
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  Profile links are added in <code className="rounded bg-muted px-1 py-0.5">src/data/profile.ts</code>{" "}
                  once finalised.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-2xl border border-border bg-card p-6 shadow-[0_24px_60px_-32px_rgba(28,25,23,0.28)] sm:p-8"
              aria-label="Contact form"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id="contact-name"
                  label="Your name"
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={update("name")}
                  error={errors.name}
                  autoComplete="name"
                />
                <Field
                  id="contact-email"
                  label="Your email"
                  type="email"
                  placeholder="jane@example.com"
                  value={form.email}
                  onChange={update("email")}
                  error={errors.email}
                  autoComplete="email"
                />
              </div>

              <div className="mt-5">
                <Field
                  id="contact-subject"
                  label="Subject"
                  placeholder="What is this about?"
                  value={form.subject}
                  onChange={update("subject")}
                  error={errors.subject}
                />
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-foreground">
                  Message <span aria-hidden="true" className="text-primary">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me a little about it…"
                  value={form.message}
                  onChange={update("message")}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={cn(
                    "w-full resize-none rounded-xl border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60",
                    "focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20",
                    errors.message ? "border-destructive/60" : "border-input"
                  )}
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-destructive">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_-10px_rgba(124,58,237,0.55)] transition-all hover:-translate-y-0.5 hover:bg-violet-700 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send message
                    </>
                  )}
                </button>
                <p className="text-xs leading-relaxed text-muted-foreground sm:max-w-[15rem] sm:text-right">
                  Messages are stored securely. Direct email delivery from this form is coming soon.
                </p>
              </div>

              {/* Honest status feedback */}
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
                >
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong>Message received and saved.</strong> I&apos;ll get back to you as soon as I
                    can. For anything urgent, email me directly at{" "}
                    <a href={`mailto:${profile.email}`} className="font-semibold underline">
                      {profile.email}
                    </a>
                    .
                  </span>
                </motion.div>
              )}
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                  <span>
                    {serverError} You can also reach me directly at{" "}
                    <a href={`mailto:${profile.email}`} className="font-semibold underline">
                      {profile.email}
                    </a>
                    .
                  </span>
                </motion.div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  Icon,
  label,
  value,
  href,
}: {
  Icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-accent text-primary transition-transform group-hover:scale-105">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span>
        <span className="block text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
          {label}
        </span>
        <span className="block text-sm font-semibold text-foreground group-hover:text-primary">
          {value}
        </span>
      </span>
    </>
  );

  return (
    <li>
      {href ? (
        <a
          href={href}
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_16px_36px_-22px_rgba(124,58,237,0.4)]"
        >
          {content}
        </a>
      ) : (
        <div className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4">
          {content}
        </div>
      )}
    </li>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
        {label} <span aria-hidden="true" className="text-primary">*</span>
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60",
          "focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20",
          error ? "border-destructive/60" : "border-input"
        )}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-destructive">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
