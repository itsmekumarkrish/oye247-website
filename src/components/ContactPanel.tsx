"use client";

import { useState, type FormEvent } from "react";
import { ENGAGEMENT_MODELS, SITE_META } from "@/data/site";
import { ArrowRightIcon } from "./Icons";

interface FormState {
  name: string;
  phone: string;
  email: string;
  company: string;
  scope: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  phone: "",
  email: "",
  company: "",
  scope: "Single Outlet POS + QR Menu",
  message: "",
};

export function ContactPanel() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ticketId, setTicketId] = useState<string | null>(null);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (form.phone.replace(/\D/g, "").length !== 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        error?: string;
        referenceId?: string;
      };

      if (!response.ok) {
        setError(data.error ?? "Unable to submit request. Please try again.");
        return;
      }

      setTicketId(data.referenceId ?? "OYE-CONFIRMED");
      setForm(INITIAL_FORM);
    } catch {
      setError("Network error while sending your demo request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Direct channels & plans (second on mobile so form is first) */}
      <div className="order-2 flex flex-col justify-between space-y-6 rounded-xl border border-[var(--border-grid)] bg-white p-5 sm:p-6 lg:order-1 lg:col-span-5">
        <div className="space-y-5">
          <div className="space-y-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">
              Direct Channel
            </span>
            <h3 className="text-xl font-semibold tracking-tight text-[var(--ink-primary)]">
              Get a live product walkthrough.
            </h3>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Tell us about your cafe, restaurant, or business workflow. Our
              team responds the same day with a tailored live demo.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-grid)] bg-[var(--bg-canvas)] px-4 py-3">
            <div className="min-w-0">
              <span className="block font-mono text-[11px] text-[var(--ink-muted)]">
                EMAIL
              </span>
              <a
                href={`mailto:${SITE_META.email}`}
                className="block truncate font-mono text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--cobalt)]"
              >
                {SITE_META.email}
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="cursor-pointer rounded border border-[var(--border-grid)] bg-white px-3 py-1.5 font-mono text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <div className="space-y-2.5 pt-1">
            <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Available Plans
            </span>
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.code}
                className="rounded-lg border border-[var(--border-inner)] bg-[var(--bg-canvas)] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--ink-primary)]">
                    {model.title}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-[var(--cobalt)]">
                    {model.code}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                  {model.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="border-t border-[var(--border-inner)] pt-4 font-mono text-[11px] text-[var(--ink-muted)]">
          {SITE_META.location}
        </p>
      </div>

      {/* Interactive Demo Form (first on mobile) */}
      <div className="order-1 rounded-xl border border-[var(--border-grid)] bg-white p-5 sm:p-6 lg:order-2 lg:col-span-7">
        {ticketId ? (
          <div className="flex h-full flex-col justify-between space-y-6 rounded-lg border border-[var(--cobalt-border)] bg-[var(--cobalt-soft)] p-6">
            <div className="space-y-2">
              <span className="inline-block rounded bg-[var(--cobalt)] px-2 py-0.5 font-mono text-xs font-medium text-white">
                {`BOOKED // ${ticketId}`}
              </span>
              <h3 className="text-xl font-semibold text-[var(--ink-primary)]">
                Demo request received.
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                Thank you for booking an OyeHQ demo. Our onboarding team has
                logged your request under reference{" "}
                <span className="font-mono font-semibold text-[var(--ink-primary)]">
                  {ticketId}
                </span>{" "}
                and will call or WhatsApp you shortly.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => setTicketId(null)}
                className="w-full cursor-pointer rounded-md border border-[var(--border-grid)] bg-white px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] sm:w-auto"
              >
                Book another demo
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border-inner)] pb-3">
              <span className="font-mono text-xs font-semibold text-[var(--ink-primary)]">
                {"DEMO REQUEST // OYEHQ"}
              </span>
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                SAME-DAY DEMO
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="font-mono text-xs font-medium text-[var(--ink-secondary)]">
                  Your Name *
                </span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Rohan Sharma"
                  className="w-full rounded-md border border-[var(--border-grid)] bg-[var(--bg-canvas)] px-3 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--cobalt)] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="font-mono text-xs font-medium text-[var(--ink-secondary)]">
                  Mobile Number (10 digits) *
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                  value={form.phone}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
                    setForm((prev) => ({ ...prev, phone: digits }));
                  }}
                  placeholder="9876543210"
                  className="w-full rounded-md border border-[var(--border-grid)] bg-[var(--bg-canvas)] px-3 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--cobalt)] focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="font-mono text-xs font-medium text-[var(--ink-secondary)]">
                  Work Email (Optional)
                </span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="owner@yourcafe.com"
                  className="w-full rounded-md border border-[var(--border-grid)] bg-[var(--bg-canvas)] px-3 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--cobalt)] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="font-mono text-xs font-medium text-[var(--ink-secondary)]">
                  Outlet / Business Name
                </span>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, company: e.target.value }))
                  }
                  placeholder="Brew & Bite Cafe"
                  className="w-full rounded-md border border-[var(--border-grid)] bg-[var(--bg-canvas)] px-3 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--cobalt)] focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <label className="block space-y-1.5">
                <span className="font-mono text-xs font-medium text-[var(--ink-secondary)]">
                  Suite Interest
                </span>
                <select
                  value={form.scope}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, scope: e.target.value }))
                  }
                  className="w-full rounded-md border border-[var(--border-grid)] bg-[var(--bg-canvas)] px-3 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--cobalt)] focus:bg-white focus:outline-none"
                >
                  <option value="Single Outlet POS + QR Menu">
                    Single Outlet POS + QR Menu
                  </option>
                  <option value="Multi-Outlet Master HQ">
                    Multi-Outlet Master HQ
                  </option>
                  <option value="WhatsApp & Voice AI Automation">
                    WhatsApp &amp; Voice AI Automation
                  </option>
                  <option value="Complete OyeHQ Suite">
                    Complete OyeHQ Suite
                  </option>
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="font-mono text-xs font-medium text-[var(--ink-secondary)]">
                  Outlet Details &amp; Requirements (Optional)
                </span>
                <textarea
                  rows={2}
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Number of outlets, 58/80mm printer needs, QR ordering or WhatsApp AI..."
                  className="w-full resize-y rounded-md border border-[var(--border-grid)] bg-[var(--bg-canvas)] px-3 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--cobalt)] focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            {error ? (
              <p
                role="alert"
                className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
              >
                {error}
              </p>
            ) : null}

            <div className="flex flex-col-reverse items-stretch justify-between gap-3 pt-1 sm:flex-row sm:items-center">
              <span className="text-center font-mono text-[11px] text-[var(--ink-muted)] sm:text-left">
                Windows EXE · Android APK · Cloud Web
              </span>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[var(--cobalt)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--cobalt-hover)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <span>{submitting ? "Sending..." : "Request Free Demo"}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
