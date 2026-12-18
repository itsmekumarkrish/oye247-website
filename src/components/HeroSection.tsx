import { HERO_METRICS, HERO_TRUST_STRIP, SITE_META } from "@/data/site";
import { HeroShowcase } from "./HeroShowcase";
import { ArrowRightIcon } from "./Icons";

export function HeroSection() {
  return (
    <section
      id="top"
      className="blueprint-grid flex flex-col justify-between border-b border-[var(--border-grid)] lg:min-h-[calc(100dvh-4rem)]"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
        <div className="grid w-full grid-cols-1 gap-7 sm:gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left column: Value proposition + aligned metric strip */}
          <div className="flex h-full flex-col justify-between gap-5 lg:col-span-5 lg:gap-6">
            <div className="space-y-4 sm:space-y-5">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--cobalt-border)] bg-[var(--cobalt-soft)] px-2.5 py-1 sm:px-3">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--cobalt)]" />
                <span className="truncate font-mono text-[11px] font-medium tracking-wide text-[var(--cobalt)] sm:text-xs">
                  {`${SITE_META.domain.toUpperCase()} // ${SITE_META.status}`}
                </span>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <h1 className="text-[1.75rem] font-semibold leading-[1.15] tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[2.7rem] lg:leading-[1.1]">
                  Restaurant POS, QR &amp; AI automation in one suite.
                </h1>
                <p className="max-w-lg text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  OyeHQ powers 3-click counter billing, Kitchen Display (KDS),
                  bilingual QR self-ordering, multi-outlet reports, and 24/7
                  WhatsApp &amp; voice AI across Desktop and Mobile.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-[var(--cobalt)] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[var(--cobalt-hover)] sm:gap-2 sm:px-5 sm:text-sm"
                >
                  <span>Book a Free Demo</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </a>
                <a
                  href="#capabilities"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[var(--border-grid)] bg-white px-4 py-2.5 text-[13px] font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)] sm:px-5 sm:text-sm"
                >
                  <span>Explore Products</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 divide-x divide-[var(--border-inner)] overflow-hidden rounded-xl border border-[var(--border-grid)] bg-white shadow-xs sm:gap-3 sm:divide-x-0 sm:overflow-visible sm:rounded-none sm:border-0 sm:bg-transparent sm:shadow-none">
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="flex flex-col justify-between px-2 py-2.5 sm:rounded-xl sm:border sm:border-[var(--border-grid)] sm:bg-white sm:px-3.5 sm:py-3 sm:shadow-xs"
                >
                  <p className="font-mono text-[11px] font-semibold tracking-tight text-[var(--ink-primary)] sm:text-sm">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-tight text-[var(--ink-secondary)] sm:mt-1 sm:text-xs">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Bento product showcase stretched flush with left */}
          <div className="flex h-full flex-col lg:col-span-7">
            <HeroShowcase />
          </div>
        </div>
      </div>

      {/* Bottom platform strip anchoring the desktop hero viewport */}
      <div className="hidden border-t border-[var(--border-grid)] bg-white/80 backdrop-blur-xs lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3.5">
          <div className="flex flex-wrap items-center gap-6">
            {HERO_TRUST_STRIP.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 font-mono text-xs text-[var(--ink-secondary)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--cobalt)]" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <a
            href="#capabilities"
            className="shrink-0 font-mono text-xs font-semibold text-[var(--cobalt)] transition-colors hover:text-[var(--cobalt-hover)]"
          >
            Explore Product Suite ↓
          </a>
        </div>
      </div>
    </section>
  );
}
