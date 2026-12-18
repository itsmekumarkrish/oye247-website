"use client";

import { useState } from "react";
import {
  STACK_FILTERS,
  TECH_STACK,
  type StackCategory,
} from "@/data/site";

export function StackExplorer() {
  const [activeCategory, setActiveCategory] = useState<StackCategory>("all");

  const visibleItems =
    activeCategory === "all"
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Filter technologies by layer"
        >
          {STACK_FILTERS.map((filter) => {
            const active = filter.id === activeCategory;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(filter.id)}
                className={`cursor-pointer rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-white"
                    : "border-[var(--border-grid)] bg-white text-[var(--ink-secondary)] hover:border-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-[var(--ink-muted)]">
          SHOWING {String(visibleItems.length).padStart(2, "0")} MODULES
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {visibleItems.map((tech) => (
          <div
            key={tech.name}
            className="flex flex-col justify-between rounded-lg border border-[var(--border-grid)] bg-white p-4 transition-colors hover:border-[var(--cobalt)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                  {tech.name}
                </h3>
                <span className="rounded bg-[var(--cobalt-soft)] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--cobalt)]">
                  {tech.category}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[var(--ink-secondary)]">
                {tech.role}
              </p>
            </div>
            <p className="mt-4 border-t border-[var(--border-inner)] pt-2.5 font-mono text-[11px] text-[var(--ink-muted)]">
              {tech.spec}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
