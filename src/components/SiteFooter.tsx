import {
  ENGAGEMENT_MODELS,
  NAV_LINKS,
  SITE_META,
} from "@/data/site";
import {
  ArrowRightIcon,
  ArrowUpIcon,
  BrandMark,
  GitHubIcon,
  LinkedInIcon,
  XIcon,
} from "./Icons";

const PRODUCT_LINKS = [
  { label: "Counter POS & KDS", href: "#capabilities" },
  { label: "QR Self-Ordering", href: "#capabilities" },
  { label: "Master HQ & Reports", href: "#capabilities" },
  { label: "WhatsApp & Voice AI", href: "#capabilities" },
] as const;

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    href: "https://github.com/oyehq",
    icon: "github",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/oyehq",
    icon: "linkedin",
  },
  {
    name: "X",
    href: "https://x.com/oyehq",
    icon: "x",
  },
] as const;

function renderSocialIcon(icon: (typeof SOCIAL_LINKS)[number]["icon"]) {
  switch (icon) {
    case "github":
      return <GitHubIcon className="h-4 w-4" />;
    case "linkedin":
      return <LinkedInIcon className="h-4 w-4" />;
    case "x":
      return <XIcon className="h-4 w-4" />;
  }
}

export function SiteFooter() {
  return (
    <footer className="bg-white text-[var(--ink-primary)]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Compact Cobalt Pre-Footer Banner */}
        <div className="mb-10 flex flex-col justify-between gap-4 rounded-2xl bg-[var(--cobalt)] p-5 text-white shadow-sm sm:flex-row sm:items-center sm:p-6">
          <div className="space-y-1">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-100">
              {"OYEHQ SUITE // READY IN 24 HOURS"}
            </span>
            <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
              Run your counter, QR menu &amp; AI from one place.
            </h3>
            <p className="text-xs text-blue-100 sm:text-sm">
              Windows POS · Android App · 58/80mm Thermal Print · WhatsApp AI
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[var(--cobalt)] transition-colors hover:bg-blue-50 sm:w-auto"
          >
            <span>Book a Free Demo</span>
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Brand & Status */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-[var(--ink-primary)]"
            >
              <BrandMark className="h-7 w-7 shrink-0" />
              <div className="flex items-baseline gap-2">
                <span className="text-base font-semibold tracking-tight">
                  {SITE_META.brand}
                </span>
                <span className="rounded border border-[var(--border-inner)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--ink-secondary)]">
                  POS &amp; AI Suite
                </span>
              </div>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-secondary)]">
              All-in-one Restaurant POS, QR Self-Ordering, Multi-Outlet Master
              HQ, and 24/7 WhatsApp &amp; Voice AI at {SITE_META.domain}.
            </p>

            <div className="inline-flex items-center gap-2 rounded-md border border-[var(--cobalt-border)] bg-[var(--cobalt-soft)] px-2.5 py-1">
              <span className="h-2 w-2 rounded-full bg-[var(--cobalt)]" />
              <span className="font-mono text-[11px] font-medium text-[var(--cobalt)]">
                {"ALL SYSTEMS OPERATIONAL // 24/7 SUPPORT"}
              </span>
            </div>

            <div className="space-y-1 pt-1">
              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-block font-mono text-xs font-medium text-[var(--ink-primary)] underline decoration-[var(--border-grid)] underline-offset-4 transition-colors hover:text-[var(--cobalt)] hover:decoration-[var(--cobalt)]"
              >
                {SITE_META.email}
              </a>
              <p className="font-mono text-xs text-[var(--ink-muted)]">
                {SITE_META.location}
              </p>
            </div>
          </div>

          {/* Balanced Navigation Columns */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-7">
            <div className="space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">
                {"01 // Explore"}
              </h3>
              <ul className="space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-[var(--ink-secondary)] transition-colors hover:text-[var(--cobalt)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">
                {"02 // Products"}
              </h3>
              <ul className="space-y-2.5">
                {PRODUCT_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-[var(--ink-secondary)] transition-colors hover:text-[var(--cobalt)]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 space-y-3 border-t border-[var(--border-inner)] pt-5 sm:col-span-1 sm:border-t-0 sm:pt-0">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">
                {"03 // Plans"}
              </h3>
              <ul className="grid grid-cols-1 gap-2 sm:space-y-2.5 sm:block">
                {ENGAGEMENT_MODELS.map((model) => (
                  <li key={model.code}>
                    <a
                      href="#contact"
                      className="text-sm text-[var(--ink-secondary)] transition-colors hover:text-[var(--cobalt)]"
                    >
                      {model.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Colophon Bar */}
      <div className="border-t border-[var(--border-inner)] bg-[var(--bg-canvas)]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-5 sm:flex-row sm:items-center sm:px-6">
          <p className="font-mono text-xs text-[var(--ink-muted)]">
            {`© 2026 ${SITE_META.brand} · ${SITE_META.domain}`}
          </p>

          <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
            <div className="flex items-center gap-1.5">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.name}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-grid)] bg-white text-[var(--ink-secondary)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]"
                >
                  {renderSocialIcon(item.icon)}
                </a>
              ))}
            </div>

            <a
              href="#top"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-grid)] bg-white px-3 font-mono text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]"
            >
              <span>Top</span>
              <ArrowUpIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
