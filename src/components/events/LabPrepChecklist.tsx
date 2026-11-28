"use client";

import { useState } from "react";
import * as m from "motion/react-m";
import { Check, Terminal } from "lucide-react";

interface LabPrepChecklistProps {
  items: string[];
}

/**
 * Pure client-side tactile "Before You Arrive — Lab Prep" checklist.
 * Zero backend, zero tracking, zero localStorage hydration mismatch.
 */
export function LabPrepChecklist({ items }: LabPrepChecklistProps) {
  const [checkedIndices, setCheckedIndices] = useState<number[]>([]);

  const total = items.length;
  const completed = checkedIndices.length;
  const isReady = total > 0 && completed === total;
  const progress = total > 0 ? completed / total : 0;

  const toggleItem = (idx: number) => {
    setCheckedIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="gdg-card-bevel rounded-2xl border border-hairline bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-hairline bg-canvas text-gdg-blue-ink">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="prerequisites-heading"
              className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl"
            >
              Before you arrive &mdash; Lab prep
            </h2>
            <p className="font-mono text-xs text-ink-muted">
              Tick off each step to get your machine lab-ready.
            </p>
          </div>
        </div>

        <span
          aria-live="polite"
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold tabular-nums transition-colors ${
            isReady
              ? "border-[#34A853]/40 bg-[#34A853]/15 text-[#137333] dark:border-[#81C995]/40 dark:bg-[#81C995]/15 dark:text-[#A8DAB5]"
              : "border-hairline bg-canvas text-ink-muted"
          }`}
        >
          {isReady && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
          <span>{isReady ? `${completed}/${total} Ready` : `${completed}/${total} done`}</span>
        </span>
      </div>

      {/* GPU-Composited Animated Progress Bar (scaleX only) */}
      <div
        aria-hidden="true"
        className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted"
      >
        <m.div
          initial={false}
          animate={{ scaleX: progress }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          style={{ transformOrigin: "left" }}
          className={`h-full w-full will-change-transform ${
            isReady ? "bg-[#34A853]" : "bg-[#4285F4]"
          }`}
        />
      </div>

      {/* Clickable Prep Rows */}
      <ul className="mt-4 divide-y divide-hairline border-y border-hairline">
        {items.map((item, idx) => {
          const checked = checkedIndices.includes(idx);
          return (
            <li key={item}>
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => toggleItem(idx)}
                className="group flex w-full items-start gap-3 py-3.5 text-left transition-colors hover:bg-surface-muted/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4] sm:px-2"
              >
                <m.span
                  aria-hidden="true"
                  animate={checked ? { scale: [0.85, 1.08, 1] } : { scale: 1 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                    checked
                      ? "border-[#34A853] bg-[#34A853] text-white dark:border-[#81C995] dark:bg-[#81C995] dark:text-[#0C0F14]"
                      : "border-hairline bg-canvas text-transparent group-hover:border-gdg-blue/60"
                  }`}
                >
                  <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                </m.span>

                <span
                  className={`text-sm leading-relaxed transition-colors sm:text-[15px] ${
                    checked
                      ? "text-ink-muted line-through decoration-ink-muted/60"
                      : "font-medium text-ink"
                  }`}
                >
                  {item}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
