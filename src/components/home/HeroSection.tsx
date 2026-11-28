"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import * as m from "motion/react-m";
import { ArrowRight, Search } from "lucide-react";
import { HeroTrackPlayground } from "@/components/home/HeroTrackPlayground";
import { COMMAND_PALETTE_EVENT } from "@/components/layout/CommandPalette";
import { GridCrosshairs } from "@/components/ui/GridCrosshairs";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { getUpcomingEvents } from "@/data/events";

let cachedHeroSec: number | null = null;
let heroIntervalId: number | null = null;
const heroTimeListeners = new Set<() => void>();

function emitHeroSecond() {
  const nextSec = Math.floor(Date.now() / 1000);
  if (nextSec !== cachedHeroSec) {
    cachedHeroSec = nextSec;
    heroTimeListeners.forEach((listener) => listener());
  }
}

function subscribeHeroSeconds(onStoreChange: () => void) {
  heroTimeListeners.add(onStoreChange);

  if (heroIntervalId === null) {
    heroIntervalId = window.setInterval(emitHeroSecond, 1000);
    window.setTimeout(emitHeroSecond, 0);
  }

  return () => {
    heroTimeListeners.delete(onStoreChange);
    if (heroTimeListeners.size === 0 && heroIntervalId !== null) {
      window.clearInterval(heroIntervalId);
      heroIntervalId = null;
    }
  };
}

function getHeroClientSnapshot(): number | null {
  return cachedHeroSec;
}

function getHeroServerSnapshot(): number | null {
  return null;
}

function padTwo(value: number) {
  return String(Math.max(0, value)).padStart(2, "0");
}

function CompactCountdownChips({
  dateISO,
  eventTitle,
}: {
  dateISO: string;
  eventTitle: string;
}) {
  const nowSec = useSyncExternalStore(
    subscribeHeroSeconds,
    getHeroClientSnapshot,
    getHeroServerSnapshot
  );

  const targetSec = Math.floor(new Date(dateISO).getTime() / 1000);
  const diffSec = nowSec === null ? null : Math.max(0, targetSec - nowSec);

  const segments = [
    {
      label: "d",
      value: diffSec === null ? "--" : padTwo(Math.floor(diffSec / 86400)),
    },
    {
      label: "h",
      value:
        diffSec === null ? "--" : padTwo(Math.floor((diffSec % 86400) / 3600)),
    },
    {
      label: "m",
      value:
        diffSec === null ? "--" : padTwo(Math.floor((diffSec % 3600) / 60)),
    },
    {
      label: "s",
      value: diffSec === null ? "--" : padTwo(diffSec % 60),
    },
  ];

  return (
    <div
      role="timer"
      aria-label={`Countdown to ${eventTitle}`}
      className="inline-flex shrink-0 items-center gap-1.5"
    >
      {segments.map((seg) => (
        <span
          key={seg.label}
          className="inline-flex items-baseline gap-0.5 rounded-md border border-hairline bg-surface px-2 py-1 font-mono text-xs font-semibold tabular-nums text-ink"
        >
          <span>{seg.value}</span>
          <span className="text-[11px] font-medium text-ink-muted">
            {seg.label}
          </span>
        </span>
      ))}
    </div>
  );
}

export function HeroSection() {
  const nextEvent = getUpcomingEvents()[0];
  const shortDate = nextEvent
    ? nextEvent.dateDisplay.split(/\s+/).slice(0, 2).join(" ")
    : "12 Dec";

  return (
    <section className="relative bg-canvas py-10 sm:py-14 lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center lg:py-10">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (6 cols): Headline, Intro, CTAs, Next Session Row, Chapter Metadata */}
          <div className="min-w-0 lg:col-span-6">
            <m.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="text-4xl font-bold leading-[1.03] tracking-tight text-ink sm:text-5xl xl:text-[3.5rem]"
            >
              Build open systems together at RVCE.
            </m.h1>

            <m.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 28,
                delay: 0.08,
              }}
              className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-ink-muted text-pretty sm:text-base"
            >
              A student-run developer community at RV College of Engineering
              building across Web, AI/ML, Cloud, and Android&mdash;through
              hands-on workshops, code labs, and weekend study jams.
            </m.p>

            {/* Primary CTA Row */}
            <m.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 28,
                delay: 0.14,
              }}
              className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
            >
              <MagneticButton className="w-full sm:w-auto">
                <Link
                  href="/events"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1A73E8] px-4 py-2.5 text-sm font-bold text-white transition-spring hover:-translate-y-0.5 hover:bg-[#1557B0] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4] dark:bg-[#669DF6] dark:text-[#0C0F14] dark:hover:bg-[#8AB4F8] sm:w-auto sm:px-5"
                >
                  <span>Explore Events</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </MagneticButton>

              <MagneticButton className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new Event(COMMAND_PALETTE_EVENT))
                  }
                  aria-label="Open quick search"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-hairline bg-surface px-4 py-2.5 text-sm font-bold text-ink transition-spring hover:-translate-y-0.5 hover:bg-surface-muted active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4] sm:w-auto"
                >
                  <Search
                    className="h-4 w-4 shrink-0 text-ink-muted"
                    aria-hidden="true"
                  />
                  <span>Quick Search</span>
                  <kbd
                    aria-hidden="true"
                    className="ml-0.5 hidden rounded border border-hairline bg-canvas px-1.5 py-0.5 font-mono text-[11px] font-semibold leading-none text-ink-muted sm:inline-flex"
                  >
                    ⌘K
                  </kbd>
                </button>
              </MagneticButton>
            </m.div>

            {/* Clean Next Session Row */}
            {nextEvent && (
              <m.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 280,
                  damping: 26,
                  delay: 0.2,
                }}
              >
                <Link
                  href={`/events/${nextEvent.slug}`}
                  className="group mt-8 flex flex-col gap-3 border-t border-hairline pt-6 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4]"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="flex items-center gap-2 font-mono text-xs text-ink-muted">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#34A853]"
                      />
                      <span>{`Next Session · ${shortDate}`}</span>
                    </p>
                    <p className="flex items-center gap-1.5 text-base font-bold tracking-tight text-ink">
                      <span>{nextEvent.title}</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink"
                        aria-hidden="true"
                      />
                    </p>
                    <p className="font-mono text-xs text-ink-muted">
                      {`${nextEvent.venue} · ${nextEvent.timeDisplay}`}
                    </p>
                  </div>

                  <CompactCountdownChips
                    dateISO={nextEvent.dateISO}
                    eventTitle={nextEvent.title}
                  />
                </Link>
              </m.div>
            )}

            {/* Understated Chapter Metadata Line */}
            <m.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 26,
                delay: 0.24,
              }}
              className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-ink-muted"
            >
              <span className="tabular-nums">04 Technical Tracks</span>
              <span aria-hidden="true" className="text-ink-muted/60">
                ·
              </span>
              <span className="tabular-nums">06 Core Organizers</span>
              <span aria-hidden="true" className="text-ink-muted/60">
                ·
              </span>
              <Link
                href="/team"
                className="group inline-flex items-center gap-1 font-semibold text-ink transition-colors hover:text-[#1765CC] dark:hover:text-[#669DF6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4]"
              >
                <span>Meet the Team</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </m.div>
          </div>

          {/* Right Column (6 cols): Sole Bold Color Focal Point — BendingIndicator + Fanned 3D Track Deck */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 26,
              delay: 0.16,
            }}
            className="min-w-0 lg:col-span-6"
          >
            <HeroTrackPlayground />
          </m.div>
        </div>
      </div>
      <GridCrosshairs />
    </section>
  );
}
