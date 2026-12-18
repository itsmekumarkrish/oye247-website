import { StackExplorer } from "./StackExplorer";

export function TechStackSection() {
  return (
    <section
      id="stack"
      className="blueprint-grid border-b border-[var(--border-grid)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[var(--border-grid)] pb-8 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--cobalt)]">
              {"02 // Platform Ecosystem"}
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              Everything connected—software, printers &amp; AI.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
            Explore the billing, QR ordering, hardware printing, and AI
            automation modules included across the OyeHQ platform.
          </p>
        </div>

        <StackExplorer />
      </div>
    </section>
  );
}
