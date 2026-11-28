"use client";

import type { PointerEvent } from "react";
import Link from "next/link";
import * as m from "motion/react-m";
import { ArrowRight, Search } from "lucide-react";
import { EventArtwork } from "@/components/events/EventArtwork";
import { CountdownTimer } from "@/components/home/CountdownTimer";
import { HeroTrackPlayground } from "@/components/home/HeroTrackPlayground";
import { COMMAND_PALETTE_EVENT } from "@/components/layout/CommandPalette";
import { GridCrosshairs } from "@/components/ui/GridCrosshairs";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { getUpcomingEvents } from "@/data/events";

function handleSpotlightMove(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--mouse-x",
    `${event.clientX - rect.left}px`
  );
  event.currentTarget.style.setProperty(
    "--mouse-y",
    `${event.clientY - rect.top}px`
  );
}

export function HeroSection() {
  const nextEvent = getUpcomingEvents()[0];
  const shortDate = nextEvent
    ? nextEvent.dateDisplay.split(/\s+/).slice(0, 2).join(" ")
    : "12 Dec";

  return (
    <section className="relative bg-canvas pt-5 pb-10 lg:flex lg:min-h-[calc(100svh-4rem)] lg:flex-col lg:justify-center lg:py-8">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Row 1: Plain Solid-Ink Display Headline */}
        <m.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          className="text-[clamp(2.4rem,4.5vw,4.15rem)] font-bold leading-[1.0] tracking-[-0.04em] text-ink"
        >
          Build open systems together at RVCE.
        </m.h1>

        {/* Row 2: Asymmetric Intro Paragraph + Right-Aligned Primary Actions */}
        <m.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 28,
            delay: 0.1,
          }}
          className="mt-3 grid grid-cols-1 items-end gap-4 lg:grid-cols-12 lg:gap-6"
        >
          <p className="max-w-[56ch] text-[14.5px] leading-relaxed text-ink-muted text-pretty sm:text-base lg:col-span-7 lg:text-[1.05rem]">
            A student-run developer community at RV College of Engineering
            building across Web, AI/ML, Cloud, and Android&mdash;through
            hands-on workshops, code labs, and weekend study jams.
          </p>

          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3 lg:col-span-5 lg:flex lg:justify-end">
            <MagneticButton className="w-full sm:w-auto">
              <Link
                href="/events"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#1A73E8] px-3.5 py-2 text-sm font-bold text-white transition-spring hover:-translate-y-0.5 hover:bg-[#1557B0] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4] dark:bg-[#669DF6] dark:text-[#0C0F14] dark:hover:bg-[#8AB4F8] sm:min-h-[44px] sm:w-auto sm:gap-2 sm:px-5 sm:py-2.5"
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
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-hairline bg-surface px-3.5 py-2 text-sm font-bold text-ink transition-spring hover:-translate-y-0.5 hover:bg-surface-muted active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4] sm:min-h-[44px] sm:w-auto sm:gap-2 sm:px-4 sm:py-2.5"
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
          </div>
        </m.div>

        {/* Row 3: 5 / 5 / 2 Asymmetric Hero Bento Row — Fits 100% Above the Fold on 1280×720 / 1366×768 */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 280,
            damping: 26,
            delay: 0.16,
          }}
          className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          {/* Left (5 cols): Vibrant Material 3 Next Session Poster Card + Large EventArtwork + Live Countdown */}
          {nextEvent && (
            <Link
              href={`/events/${nextEvent.slug}`}
              onPointerMove={handleSpotlightMove}
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
              }}
              className="gdg-card-bevel gdg-spotlight group relative flex min-h-[296px] flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-[#C5221F] p-5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.3)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4] lg:col-span-5 lg:h-[305px]"
            >
              {/* Soft Ambient Corner Warmth (No Cluttered Giant Shapes) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#961816]/75 via-transparent to-[#EA4335]/35"
              />
              <div
                aria-hidden="true"
                className="gdg-spotlight-layer pointer-events-none absolute inset-0 z-10 rounded-2xl"
              />

              {/* Top Row: Next Session Pill + Arrow */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-md bg-white px-2.5 py-1 font-mono text-xs font-bold text-[#111827]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#34A853]"
                  />
                  <span>{`Next Session · ${shortDate}`}</span>
                </span>

                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-black/25 text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              {/* Expressive M3 Tux-Bot Anchored Cleanly on Right Side */}
              <div className="relative z-10 my-1 flex justify-end sm:absolute sm:top-1/2 sm:right-6 sm:my-0 sm:-translate-y-1/2">
                <EventArtwork
                  slug={nextEvent.slug}
                  className="h-28 w-28 sm:h-32 sm:w-32"
                />
              </div>

              {/* Bottom-Left Event Info + Static Tabular Countdown */}
              <div className="relative z-10 mt-auto max-w-[290px] sm:max-w-[320px]">
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-[1.7rem]">
                  {nextEvent.title}
                </h2>
                <p className="mt-1 flex flex-col gap-0.5 font-mono text-xs text-[#FDE5E3]">
                  <span>{nextEvent.venue}</span>
                  <span className="whitespace-nowrap tabular-nums">
                    {nextEvent.timeDisplay}
                  </span>
                </p>
                <CountdownTimer event={nextEvent} variant="overlay" />
              </div>
            </Link>
          )}

          {/* Center (5 cols): Fanned 3D Track Deck + Compact BendingIndicator */}
          <div className="min-w-0 lg:col-span-5 lg:h-[305px]">
            <HeroTrackPlayground />
          </div>

          {/* Right (2 cols): High-Contrast Charcoal Chapter Stat Tile */}
          <Link
            href="/team"
            onPointerMove={handleSpotlightMove}
            className="gdg-card-bevel gdg-spotlight group relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-[#151513] p-5 text-[#F6F4EE] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4] dark:bg-[#1A1D24] dark:text-[#F6F4EE] lg:col-span-2 lg:h-[305px]"
          >
            <div
              aria-hidden="true"
              className="gdg-spotlight-layer pointer-events-none absolute inset-0 z-10 rounded-2xl"
            />

            {/* Top: 4 Colored Google Geometric Squares */}
            <div
              aria-hidden="true"
              className="relative z-10 flex items-center gap-2"
            >
              <span className="h-3 w-3 rounded-[2px] bg-[#4285F4]" />
              <span className="h-3 w-3 rounded-[2px] bg-[#34A853]" />
              <span className="h-3 w-3 rounded-[2px] bg-[#EA4335]" />
              <span className="h-3 w-3 rounded-[2px] bg-[#FBBC04]" />
            </div>

            {/* Middle: Structured Stat Stack */}
            <div className="relative z-10 my-auto space-y-3 py-3">
              <div>
                <p className="font-display text-3xl font-bold leading-none tabular-nums text-[#F6F4EE]">
                  04
                </p>
                <p className="mt-1 font-mono text-xs text-[#F6F4EE]/70">
                  Technical Tracks
                </p>
              </div>
              <div className="border-t border-white/15 pt-3">
                <p className="font-display text-3xl font-bold leading-none tabular-nums text-[#F6F4EE]">
                  06
                </p>
                <p className="mt-1 font-mono text-xs text-[#F6F4EE]/70">
                  Core Team Organizers
                </p>
              </div>
            </div>

            {/* Bottom: Open to all branches + Meet the Team */}
            <div className="relative z-10 space-y-2 border-t border-white/15 pt-3">
              <p className="font-mono text-[11px] text-[#F6F4EE]/65">
                Open to all branches
              </p>
              <span className="inline-flex w-full items-center justify-between gap-2 font-mono text-xs font-bold text-[#F6F4EE]">
                <span>Meet the Team</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        </m.div>
      </div>
      <GridCrosshairs />
    </section>
  );
}
