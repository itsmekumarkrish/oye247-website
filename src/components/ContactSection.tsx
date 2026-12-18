import { ContactPanel } from "./ContactPanel";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="blueprint-grid border-b border-[var(--border-grid)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[var(--border-grid)] pb-8 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--cobalt)]">
              {"04 // Book a Free Demo"}
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              See OyeHQ running on your counter &amp; mobile.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
            Schedule a live walkthrough of OyeHQ POS, QR Ordering, Master HQ,
            and WhatsApp/Voice AI tailored to your outlets.
          </p>
        </div>

        <ContactPanel />
      </div>
    </section>
  );
}
