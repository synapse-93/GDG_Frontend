"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { EventItem } from "@/data/events";

interface CountdownTimerProps {
  event: EventItem;
  variant?: "overlay" | "bar";
}

let cachedNowSec: number | null = null;
let intervalId: number | null = null;
const listeners = new Set<() => void>();

function emitCurrentSecond() {
  const nextSec = Math.floor(Date.now() / 1000);
  if (nextSec !== cachedNowSec) {
    cachedNowSec = nextSec;
    listeners.forEach((listener) => listener());
  }
}

function subscribeToSeconds(onStoreChange: () => void) {
  listeners.add(onStoreChange);

  if (intervalId === null) {
    intervalId = window.setInterval(emitCurrentSecond, 1000);
    window.setTimeout(emitCurrentSecond, 0);
  }

  return () => {
    listeners.delete(onStoreChange);
    if (listeners.size === 0 && intervalId !== null) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
  };
}

function getClientSecondSnapshot(): number | null {
  return cachedNowSec;
}

function getServerSecondSnapshot(): number | null {
  return null;
}

function padTwo(value: number) {
  return String(Math.max(0, value)).padStart(2, "0");
}

export function CountdownTimer({
  event,
  variant = "overlay",
}: CountdownTimerProps) {
  const nowSec = useSyncExternalStore(
    subscribeToSeconds,
    getClientSecondSnapshot,
    getServerSecondSnapshot
  );

  const targetSec = Math.floor(new Date(event.dateISO).getTime() / 1000);
  const diffSec = nowSec === null ? null : Math.max(0, targetSec - nowSec);
  const hasStarted = diffSec === 0;

  const days = diffSec === null ? "--" : padTwo(Math.floor(diffSec / 86400));
  const hours =
    diffSec === null ? "--" : padTwo(Math.floor((diffSec % 86400) / 3600));
  const minutes =
    diffSec === null ? "--" : padTwo(Math.floor((diffSec % 3600) / 60));
  const seconds = diffSec === null ? "--" : padTwo(diffSec % 60);

  const segments = [
    { label: "d", value: days },
    { label: "h", value: hours },
    { label: "m", value: minutes },
    { label: "s", value: seconds },
  ];

  if (variant === "overlay") {
    return (
      <div
        role="timer"
        aria-label={`Countdown to ${event.title}`}
        className="mt-3.5 inline-flex items-center divide-x divide-white/20 border-t border-white/20 pt-3 font-mono font-semibold tabular-nums text-white"
      >
        {segments.map((seg) => (
          <div
            key={seg.label}
            className="inline-flex items-baseline gap-0.5 px-2.5 first:pl-0 last:pr-0"
          >
            <span className="text-lg font-semibold leading-none tabular-nums text-white sm:text-xl">
              {seg.value}
            </span>
            <span className="text-xs font-medium text-white/75">
              {seg.label}
            </span>
          </div>
        ))}
      </div>
    );
  }

  const shortDate = event.dateDisplay.split(/\s+/).slice(0, 2).join(" ");

  return (
    <div className="group relative border-y border-hairline py-3.5 transition-colors hover:bg-surface-muted/40 sm:py-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-[1.5px] bg-[#34A853]"
            />
            <span>{hasStarted ? "Live Now:" : "Next Session:"}</span>
          </span>

          <Link
            href={`/events/${event.slug}`}
            className="inline-flex items-center gap-1.5 rounded font-bold tracking-tight text-ink transition-colors group-hover:text-gdg-blue-ink after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4]"
          >
            <span>{event.title}</span>
            <ArrowRight
              className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-gdg-blue-ink"
              aria-hidden="true"
            />
          </Link>

          <span
            aria-hidden="true"
            className="hidden text-ink-muted sm:inline"
          >
            &middot;
          </span>
          <span className="font-mono text-xs text-ink-muted tabular-nums">
            {shortDate} &middot; {event.venue}
          </span>
        </div>

        <div
          role="timer"
          aria-label={`Countdown to ${event.title}`}
          className="flex shrink-0 items-center divide-x divide-hairline border-t border-hairline pt-2.5 font-mono font-semibold tabular-nums lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6"
        >
          {segments.map((seg) => (
            <div
              key={seg.label}
              className="inline-flex items-baseline gap-0.5 px-2.5 first:pl-0 last:pr-0"
            >
              <span className="text-lg font-semibold leading-none tabular-nums text-ink sm:text-xl">
                {seg.value}
              </span>
              <span className="text-xs font-medium text-ink-muted">
                {seg.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
