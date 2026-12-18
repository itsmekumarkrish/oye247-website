"use client";

import { useState } from "react";
import { SOFTWARE_SCREENS, type SoftwareScreen } from "@/data/site";

export function HeroShowcase() {
  const [activeId, setActiveId] = useState<SoftwareScreen["id"]>("pos");
  const [mobileView, setMobileView] = useState<"mobile" | "desktop">("mobile");

  const screen =
    SOFTWARE_SCREENS.find((item) => item.id === activeId) ??
    SOFTWARE_SCREENS[0];

  return (
    <div className="flex h-full flex-1 flex-col gap-2.5 sm:gap-3">
      {/* Top product screen switcher */}
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--cobalt)]" />
            <span className="whitespace-nowrap font-mono text-xs font-semibold text-[var(--ink-primary)]">
              {screen.code}
            </span>
          </div>

          {/* Mobile-only device switcher (defaults to Mobile card only) */}
          <div
            className="inline-flex items-center gap-0.5 rounded-md border border-[var(--border-grid)] bg-white p-0.5 sm:hidden"
            role="group"
            aria-label="Preview device view"
          >
            <button
              type="button"
              onClick={() => setMobileView("mobile")}
              className={`cursor-pointer rounded px-2 py-0.5 font-mono text-[11px] font-medium transition-colors ${
                mobileView === "mobile"
                  ? "bg-[var(--cobalt)] text-white"
                  : "text-[var(--ink-secondary)]"
              }`}
            >
              Mobile
            </button>
            <button
              type="button"
              onClick={() => setMobileView("desktop")}
              className={`cursor-pointer rounded px-2 py-0.5 font-mono text-[11px] font-medium transition-colors ${
                mobileView === "desktop"
                  ? "bg-[var(--cobalt)] text-white"
                  : "text-[var(--ink-secondary)]"
              }`}
            >
              Desktop
            </button>
          </div>
        </div>

        <div
          className="grid w-full grid-cols-3 gap-1 rounded-lg border border-[var(--border-grid)] bg-white p-1 sm:flex sm:w-auto sm:items-center"
          role="tablist"
          aria-label="OyeHQ Bento product previews"
        >
          {SOFTWARE_SCREENS.map((item) => {
            const selected = item.id === screen.id;
            const mobileLabel =
              item.id === "pos"
                ? "POS & QR"
                : item.id === "ai"
                  ? "WhatsApp AI"
                  : item.tabLabel;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(item.id)}
                className={`cursor-pointer whitespace-nowrap rounded-md px-2 py-1.5 text-center font-mono text-[11px] font-medium transition-colors sm:px-2.5 sm:py-1 sm:text-xs ${
                  selected
                    ? "bg-[var(--cobalt)] text-white"
                    : "text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]"
                }`}
              >
                <span className="sm:hidden">{mobileLabel}</span>
                <span className="hidden sm:inline">{item.tabLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Option H: Modular Blue & White Bento Product Grid */}
      <div className="grid flex-1 grid-cols-1 items-stretch gap-2.5 sm:grid-cols-12 sm:gap-3">
        {/* Left Bento Card: Desktop Interface */}
        <div
          className={`${
            mobileView === "desktop" ? "flex" : "hidden sm:flex"
          } flex-col justify-between gap-2.5 rounded-2xl border border-[var(--border-grid)] bg-white p-3.5 shadow-sm sm:col-span-7 sm:gap-3 sm:p-4`}
        >
          <div className="space-y-2.5 sm:space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold tracking-tight text-[var(--ink-primary)]">
                {screen.desktopTitle}
              </span>
              <span className="shrink-0 rounded-md border border-[var(--cobalt-border)] bg-[var(--cobalt-soft)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--cobalt)]">
                {screen.desktopBadge}
              </span>
            </div>

            {screen.desktopChips ? (
              <div className="hidden flex-wrap gap-1.5 sm:flex">
                {screen.desktopChips.map((chip, idx) => (
                  <span
                    key={chip}
                    className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                      idx === 0
                        ? "bg-[var(--cobalt)] text-white"
                        : "border border-[var(--border-inner)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]"
                    }`}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              {screen.desktopTiles.map((tile) => (
                <div
                  key={tile.title}
                  className={`rounded-xl border p-2.5 transition-colors sm:p-3 ${
                    tile.highlighted
                      ? "border-[var(--cobalt-border)] bg-[var(--cobalt-soft)]"
                      : "border-[var(--border-inner)] bg-[var(--bg-canvas)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-1.5">
                    <span className="text-xs font-semibold leading-snug text-[var(--ink-primary)]">
                      {tile.title}
                    </span>
                    <span className="shrink-0 font-mono text-xs font-semibold text-[var(--cobalt)]">
                      {tile.value}
                    </span>
                  </div>
                  <span className="mt-1 block font-mono text-[11px] text-[var(--ink-muted)]">
                    {tile.subtitle}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="hidden items-center justify-between gap-2 rounded-lg border border-[var(--border-inner)] bg-[var(--bg-canvas)] px-3 py-2 text-xs sm:flex">
              <span className="truncate text-[var(--ink-secondary)]">
                {screen.desktopStatusLine}
              </span>
              <span className="shrink-0 font-mono text-[11px] font-semibold text-[var(--cobalt)]">
                {screen.desktopStatusTag}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-xl bg-[var(--cobalt)] px-3 py-2.5 text-xs font-semibold text-white sm:px-3.5">
              <span className="whitespace-nowrap">
                {screen.desktopFooterLeft}
              </span>
              <span className="shrink-0 whitespace-nowrap font-mono">
                {screen.desktopFooterRight}
              </span>
            </div>
          </div>
        </div>

        {/* Right Stacked Bento Cards: Mobile + Connected Module */}
        <div
          className={`${
            mobileView === "mobile" ? "flex" : "hidden sm:flex"
          } flex-col gap-2.5 sm:col-span-5 sm:gap-3`}
        >
          {/* Top Right Solid Cobalt Mobile Card */}
          <div className="flex flex-1 flex-col justify-between gap-2.5 rounded-2xl bg-[var(--cobalt)] p-4 text-white shadow-sm sm:p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold tracking-tight">
                {screen.mobileTitle}
              </span>
              <span className="shrink-0 rounded-md bg-white/20 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                {screen.mobileBadge}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-xl bg-white/15 px-3 py-2.5 sm:py-2">
              <span className="truncate text-xs text-blue-50">
                {screen.mobileHighlightLabel}
              </span>
              <span className="shrink-0 whitespace-nowrap font-mono text-xs font-semibold text-white">
                {screen.mobileHighlightValue}
              </span>
            </div>

            <div className="space-y-1.5">
              {screen.mobileSubRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-2 rounded-lg bg-white/10 px-2.5 py-2 text-xs sm:py-1.5"
                >
                  <span className="truncate text-blue-100">{row.label}</span>
                  <span className="shrink-0 font-mono font-semibold text-white">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Right White Bento Card (desktop/tablet only) */}
          <div className="hidden flex-col justify-between rounded-2xl border border-[var(--border-grid)] bg-white p-3.5 shadow-sm sm:flex">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[var(--ink-primary)]">
                  {screen.bottomTitle}
                </p>
                <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                  {screen.bottomSubtitle}
                </p>
              </div>
              <span className="shrink-0 rounded-md border border-[var(--cobalt-border)] bg-[var(--cobalt-soft)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--cobalt)]">
                {screen.bottomBadge}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {screen.bottomMeta.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-[var(--border-inner)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
