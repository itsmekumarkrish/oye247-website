import { PROCESS_STAGES } from "@/data/site";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-[var(--border-grid)] bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-inner)] pb-8 md:flex-row md:items-end">
          <div className="min-w-0 space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--cobalt)]">
              {"03 // Built For Every Format"}
            </p>
            <h2 className="text-xl font-semibold tracking-tight text-[var(--ink-primary)] lg:whitespace-nowrap lg:text-[22px] xl:text-2xl">
              Tailored workflows from single cafes to multi-outlet chains.
            </h2>
          </div>
          <p className="max-w-md shrink-0 text-sm leading-relaxed text-[var(--ink-secondary)] md:max-w-[420px] xl:max-w-[440px]">
            Whether you run one high-volume counter or multiple hospitality and
            service outlets, OyeHQ adapts to your daily operations.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-grid)] bg-[var(--bg-canvas)] p-5"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border-inner)] pb-3">
                  <span className="font-mono text-xs font-semibold text-[var(--cobalt)]">
                    {stage.step} / {stage.code}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                    {stage.duration}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold tracking-tight text-[var(--ink-primary)]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {stage.description}
                </p>
              </div>

              <div className="mt-5 rounded border border-[var(--border-inner)] bg-white px-3 py-2">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Deliverable
                </span>
                <span className="mt-0.5 block text-xs font-medium text-[var(--ink-primary)]">
                  {stage.output}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
