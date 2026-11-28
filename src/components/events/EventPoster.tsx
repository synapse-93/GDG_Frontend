"use client";

import Image from "next/image";
import * as m from "motion/react-m";
import { DomainArtwork, type DomainKey } from "@/components/brand/DomainArtwork";
import type { EventItem, EventTrack } from "@/data/events";

interface EventPosterProps {
  event: EventItem;
  size?: "card" | "hero" | "recap";
  badgeLayoutId?: string;
  className?: string;
}

interface PosterTheme {
  bg: string;
  shapePrimary: string;
  shapeSecondary: string;
  shapeAccent: string;
  ink: string;
  mutedInk: string;
  pillBg: string;
  pillInk: string;
  dateWatermark: string;
}

/**
 * Saturated Google Brand Color-Blocked Poster Themes.
 * Every foreground/background pair meets WCAG AA+ (Yellow strictly uses #111827 dark ink).
 */
const POSTER_THEMES: Record<EventTrack, PosterTheme> = {
  Web: {
    bg: "#1765CC",
    shapePrimary: "#4285F4",
    shapeSecondary: "#0F4C9E",
    shapeAccent: "#A8C7FA",
    ink: "#FFFFFF",
    mutedInk: "#DCEAFF",
    pillBg: "#FFFFFF",
    pillInk: "#111827",
    dateWatermark: "rgba(255, 255, 255, 0.16)",
  },
  "AI / ML": {
    bg: "#137333",
    shapePrimary: "#34A853",
    shapeSecondary: "#0D5225",
    shapeAccent: "#A8DAB5",
    ink: "#FFFFFF",
    mutedInk: "#DCF5E3",
    pillBg: "#FFFFFF",
    pillInk: "#111827",
    dateWatermark: "rgba(255, 255, 255, 0.16)",
  },
  Cloud: {
    bg: "#C5221F",
    shapePrimary: "#EA4335",
    shapeSecondary: "#961816",
    shapeAccent: "#FAD2CF",
    ink: "#FFFFFF",
    mutedInk: "#FDE5E3",
    pillBg: "#FFFFFF",
    pillInk: "#111827",
    dateWatermark: "rgba(255, 255, 255, 0.16)",
  },
  Android: {
    bg: "#FBBC04",
    shapePrimary: "#FDD663",
    shapeSecondary: "#E3A000",
    shapeAccent: "#111827",
    ink: "#111827",
    mutedInk: "#1F2937",
    pillBg: "#111827",
    pillInk: "#FAF9F6",
    dateWatermark: "rgba(17, 24, 39, 0.11)",
  },
};

function resolveEventDomain(event: EventItem): DomainKey {
  switch (event.slug) {
    case "linux-and-systems-night":
      return "linux";
    case "cloud-study-jam-kubernetes-on-gcp":
      return "cloud";
    case "autonomous-ai-agents-workshop":
      return "ai";
    case "web-performance-and-edge-architecture":
      return "web";
    case "flutter-and-compose-ui-lab":
      return "android";
    case "devfest-campus-warmup":
      return "devfest";
    default:
      switch (event.track) {
        case "Cloud":
          return "cloud";
        case "AI / ML":
          return "ai";
        case "Android":
          return "android";
        default:
          return "web";
      }
  }
}

function parseDateTokens(dateDisplay: string): {
  day: string;
  month: string;
  year: string;
} {
  const parts = dateDisplay.trim().split(/\s+/);
  return {
    day: parts[0] ?? "01",
    month: (parts[1] ?? "DEC").toUpperCase(),
    year: parts[2] ?? "2026",
  };
}

export function EventPoster({
  event,
  size = "card",
  badgeLayoutId,
  className = "",
}: EventPosterProps) {
  const theme = POSTER_THEMES[event.track];
  const domain = resolveEventDomain(event);
  const { day, month, year } = parseDateTokens(event.dateDisplay);
  const isUpcoming = event.status === "upcoming";
  const isYellow = event.track === "Android";

  const heightClass =
    size === "hero"
      ? "min-h-[224px] sm:min-h-[256px]"
      : size === "recap"
      ? "min-h-[220px] sm:min-h-[250px]"
      : "min-h-[160px] lg:min-h-0 lg:h-[148px]";

  const topPad = size === "card" ? "p-3.5 sm:p-4" : "p-5";
  const bottomPad =
    size === "card" ? "px-3.5 pb-3.5 pt-1 sm:px-4 sm:pb-4" : "px-5 pb-5 pt-2";

  const scrimPillClass = isYellow
    ? "border-[#111827]/35 bg-[#111827]/12 text-[#111827]"
    : "border-white/25 bg-black/30 text-white backdrop-blur-[2px]";

  // Past Events with real workshop photography: full-bleed next/image + WCAG AA bottom dark scrim
  if (!isUpcoming && event.recapImage) {
    const trackChipStyle = isYellow
      ? { backgroundColor: "#FBBC04", color: "#111827" }
      : { backgroundColor: theme.bg, color: "#FFFFFF" };

    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#151513] text-white select-none ${
          size === "hero"
            ? "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.32)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            : ""
        } ${heightClass} ${className}`.trim()}
      >
        <div className="scroll-parallax-img pointer-events-none absolute inset-0 h-full w-full">
          <Image
            src={event.recapImage.src}
            alt={event.recapImage.alt}
            fill
            sizes={
              size === "hero"
                ? "(max-width: 768px) 100vw, 1300px"
                : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 440px"
            }
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08] motion-reduce:transform-none motion-reduce:transition-none"
          />
        </div>

        {/* Clean dark gradient scrim keeping date, track pill, and Past Recap WCAG AA legible */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
        />

        {/* Top Row: Track Badge + Past Recap & Mode Pills */}
        <div
          className={`relative z-10 flex items-center justify-between gap-2 ${topPad}`}
        >
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {badgeLayoutId ? (
              <m.span
                layoutId={badgeLayoutId}
                layout="position"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="inline-flex items-center rounded-md px-2.5 py-0.5 font-mono text-xs font-bold tracking-tight"
                style={trackChipStyle}
              >
                {event.track}
              </m.span>
            ) : (
              <span
                className="inline-flex items-center rounded-md px-2.5 py-0.5 font-mono text-xs font-bold tracking-tight"
                style={trackChipStyle}
              >
                {event.track}
              </span>
            )}

            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/25 bg-black/50 px-2 py-0.5 font-mono text-xs font-semibold text-white backdrop-blur-[2px]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-white/85"
              />
              Past Recap
            </span>
          </div>

          <span className="relative z-10 inline-flex shrink-0 items-center rounded-md border border-white/25 bg-black/50 px-2 py-0.5 font-mono text-xs font-semibold text-white backdrop-blur-[2px]">
            {event.mode}
          </span>
        </div>

        {/* Bottom Row: High-Contrast Date Lockup & Photo Attribution */}
        <div
          className={`relative z-10 flex items-end justify-between gap-4 ${bottomPad}`}
        >
          <div className="min-w-0">
            <div className="flex items-baseline gap-1.5 sm:gap-2">
              <span
                className={`font-sans font-extrabold tracking-[-0.04em] leading-none text-white tabular-nums ${
                  size === "card" ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
                }`}
              >
                {day}
              </span>
              <span
                className={`font-mono font-bold tracking-tight text-white ${
                  size === "card" ? "text-base sm:text-lg" : "text-lg sm:text-xl"
                }`}
              >
                {month}
              </span>
              <span className="font-mono text-xs font-semibold text-white/85 tabular-nums">
                {year}
              </span>
            </div>

            {size !== "card" && (
              <p className="mt-2 flex max-w-[36ch] flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-semibold leading-snug text-white/90">
                <span>{event.venue}</span>
                <span aria-hidden="true" className="hidden sm:inline">
                  &middot;
                </span>
                <span className="whitespace-nowrap tabular-nums">
                  {event.timeDisplay}
                </span>
              </p>
            )}
          </div>

          {size !== "card" && (
            <span className="hidden shrink-0 rounded-md bg-black/45 px-2 py-1 font-mono text-[10.5px] font-medium text-white/90 backdrop-blur-[2px] sm:inline-flex">
              Photo: {event.recapImage.credit}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`domain-artwork-interactive relative flex w-full flex-col justify-between overflow-hidden select-none ${heightClass} ${className}`.trim()}
      style={{ backgroundColor: theme.bg, color: theme.ink }}
    >
      {/* Expressive Material 3 Geometric Cutout Layer */}
      <svg
        aria-hidden="true"
        viewBox="0 0 480 260"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {event.track === "Web" && (
          <>
            <path
              d="M270 260V125C270 67.01 317.01 20 375 20C432.99 20 480 67.01 480 125V260H270Z"
              fill={theme.shapePrimary}
            />
            <rect
              x="318"
              y="76"
              width="114"
              height="184"
              rx="57"
              fill={theme.shapeSecondary}
            />
            <rect
              x="212"
              y="186"
              width="120"
              height="44"
              rx="22"
              fill={theme.shapeAccent}
              fillOpacity="0.32"
            />
          </>
        )}

        {event.track === "AI / ML" && (
          <>
            <g transform="translate(362 132)">
              <circle cx="-46" cy="-42" r="56" fill={theme.shapePrimary} />
              <circle cx="46" cy="-42" r="56" fill={theme.shapePrimary} />
              <circle cx="-46" cy="42" r="56" fill={theme.shapePrimary} />
              <circle cx="46" cy="42" r="56" fill={theme.shapePrimary} />
              <circle cx="0" cy="0" r="34" fill={theme.shapeSecondary} />
              <circle
                cx="0"
                cy="0"
                r="14"
                fill={theme.shapeAccent}
                fillOpacity="0.65"
              />
            </g>
            <rect
              x="220"
              y="168"
              width="66"
              height="66"
              rx="18"
              transform="rotate(45 253 201)"
              fill={theme.shapeSecondary}
              fillOpacity="0.65"
            />
          </>
        )}

        {event.track === "Cloud" && (
          <>
            <rect
              x="246"
              y="-18"
              width="250"
              height="108"
              rx="54"
              fill={theme.shapePrimary}
            />
            <rect
              x="294"
              y="108"
              width="210"
              height="96"
              rx="48"
              fill={theme.shapeSecondary}
            />
            <circle
              cx="260"
              cy="196"
              r="42"
              fill={theme.shapeAccent}
              fillOpacity="0.28"
            />
            <circle cx="288" cy="144" r="14" fill={theme.shapeSecondary} />
          </>
        )}

        {event.track === "Android" && (
          <>
            <g transform="translate(368 134)">
              <rect
                x="-82"
                y="-82"
                width="164"
                height="164"
                rx="46"
                fill={theme.shapePrimary}
              />
              <rect
                x="-82"
                y="-82"
                width="164"
                height="164"
                rx="46"
                transform="rotate(30)"
                fill={theme.shapePrimary}
              />
              <rect
                x="-82"
                y="-82"
                width="164"
                height="164"
                rx="46"
                transform="rotate(60)"
                fill={theme.shapeSecondary}
                fillOpacity="0.45"
              />
              <circle
                cx="0"
                cy="0"
                r="38"
                fill={theme.shapeAccent}
                fillOpacity="0.14"
              />
            </g>
            <rect
              x="212"
              y="188"
              width="98"
              height="36"
              rx="18"
              fill={theme.shapeSecondary}
              fillOpacity="0.45"
            />
          </>
        )}
      </svg>

      {/* Scroll-Driven Parallax Layer: Oversized Expressive Date Numeral Watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 480 260"
        preserveAspectRatio="xMidYMid slice"
        className="gdg-poster-parallax pointer-events-none absolute inset-0 h-full w-full"
      >
        <text
          x="456"
          y="236"
          textAnchor="end"
          fill={theme.dateWatermark}
          fontFamily="var(--font-plus-jakarta-sans), sans-serif"
          fontSize="148"
          fontWeight="800"
          letterSpacing="-0.05em"
        >
          {day}
        </text>
      </svg>

      {/* Top Row: Track Badge + High-Contrast Scrim Status & Mode Pills */}
      <div
        className={`relative z-10 flex items-center justify-between gap-2 ${topPad}`}
      >
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {badgeLayoutId ? (
            <m.span
              layoutId={badgeLayoutId}
              layout="position"
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              className="inline-flex items-center rounded-md px-2.5 py-0.5 font-mono text-xs font-bold tracking-tight"
              style={{ backgroundColor: theme.pillBg, color: theme.pillInk }}
            >
              {event.track}
            </m.span>
          ) : (
            <span
              className="inline-flex items-center rounded-md px-2.5 py-0.5 font-mono text-xs font-bold tracking-tight"
              style={{ backgroundColor: theme.pillBg, color: theme.pillInk }}
            >
              {event.track}
            </span>
          )}

          <span
            className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-xs font-semibold ${scrimPillClass}`}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: theme.ink }}
            />
            {isUpcoming ? "Upcoming" : "Archive"}
          </span>
        </div>

        <span
          className={`relative z-10 inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 font-mono text-xs font-semibold ${scrimPillClass}`}
        >
          {event.mode}
        </span>
      </div>

      {/* Bottom Row: Oversized Poster Date Lockup + Original DomainArtwork Illustration */}
      <div
        className={`relative z-10 flex items-end justify-between gap-4 ${bottomPad}`}
      >
        <div className="min-w-0">
          <div className="flex items-baseline gap-1.5 sm:gap-2">
            <span
              className={`font-sans font-extrabold tracking-[-0.04em] leading-none tabular-nums ${
                size === "card" ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
              }`}
            >
              {day}
            </span>
            <span
              className={`font-mono font-bold tracking-tight ${
                size === "card" ? "text-base sm:text-lg" : "text-lg sm:text-xl"
              }`}
            >
              {month}
            </span>
            <span
              className="font-mono text-xs font-semibold tabular-nums"
              style={{ color: theme.mutedInk }}
            >
              {year}
            </span>
          </div>

          {size !== "card" && (
            <p
              className="mt-2 flex max-w-[34ch] flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-semibold leading-snug"
              style={{ color: theme.mutedInk }}
            >
              <span>{event.venue}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                &middot;
              </span>
              <span className="whitespace-nowrap tabular-nums">
                {event.timeDisplay}
              </span>
            </p>
          )}

          {size === "hero" && (
            <span
              className="mt-3 hidden rounded-md px-2.5 py-1 font-sans text-xs font-bold tracking-normal sm:inline-flex"
              style={{ backgroundColor: theme.pillBg, color: theme.pillInk }}
            >
              GDG on Campus RVCE
            </span>
          )}
        </div>

        <div className="shrink-0">
          <DomainArtwork
            domain={domain}
            size={size === "card" ? "md" : "lg"}
            tone={isYellow ? "on-yellow" : "auto"}
            interactive
            className={
              size === "card" ? "h-16 w-16 lg:h-[68px] lg:w-[68px]" : undefined
            }
          />
        </div>
      </div>
    </div>
  );
}
