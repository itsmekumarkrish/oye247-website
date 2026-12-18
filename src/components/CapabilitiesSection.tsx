import { CAPABILITIES, type CapabilityItem } from "@/data/site";
import { CloudIcon, CpuIcon, LayersIcon, ServerIcon } from "./Icons";

function renderCapabilityIcon(icon: CapabilityItem["icon"]) {
  switch (icon) {
    case "layers":
      return <LayersIcon className="h-5 w-5" />;
    case "server":
      return <ServerIcon className="h-5 w-5" />;
    case "cloud":
      return <CloudIcon className="h-5 w-5" />;
    case "cpu":
      return <CpuIcon className="h-5 w-5" />;
  }
}

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="border-b border-[var(--border-grid)] bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-inner)] pb-8 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--cobalt)]">
              {"01 // Product Suite"}
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              Built to run every counter, kitchen &amp; branch.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
            From 3-click counter billing and QR dine-in menus to multi-outlet
            Master HQ and 24/7 WhatsApp &amp; voice AI automation.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {CAPABILITIES.map((item) => (
            <article
              key={item.number}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-grid)] bg-[var(--bg-canvas)] p-6 transition-colors hover:border-[var(--cobalt)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--cobalt-border)] bg-white text-[var(--cobalt)]">
                    {renderCapabilityIcon(item.icon)}
                  </div>
                  <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                    {item.code}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-[var(--ink-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {item.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[var(--border-inner)] pt-4">
                  {item.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cobalt)]" />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-[var(--border-inner)] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--ink-primary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
