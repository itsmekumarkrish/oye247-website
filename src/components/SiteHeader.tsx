"use client";

import { useState } from "react";
import { NAV_LINKS, SITE_META } from "@/data/site";
import { ArrowRightIcon, BrandMark } from "./Icons";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-grid)] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[var(--ink-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt)] rounded-md"
        >
          <BrandMark className="h-7 w-7 shrink-0" />
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold tracking-tight">
              {SITE_META.brand}
            </span>
            <span className="hidden rounded border border-[var(--border-inner)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--ink-secondary)] sm:inline-block">
              POS &amp; AI Suite
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
            >
              <span className="font-mono text-xs text-[var(--cobalt)] opacity-80 group-hover:opacity-100">
                {link.code}
              </span>
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-md bg-[var(--cobalt)] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--cobalt-hover)] sm:inline-flex"
          >
            <span>Book a Demo</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-grid)] bg-white text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-subtle)] md:hidden"
          >
            {menuOpen ? (
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none">
                <path
                  d="M5 5L15 15M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none">
                <path
                  d="M3.5 6H16.5M3.5 10H16.5M3.5 14H16.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-[var(--border-inner)] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between rounded-md border border-[var(--border-inner)] bg-[var(--bg-canvas)] px-3 py-2 text-sm font-medium text-[var(--ink-primary)]"
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-[var(--cobalt)]">
                  {link.code}
                </span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-[var(--cobalt)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <span>Book a Demo</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
