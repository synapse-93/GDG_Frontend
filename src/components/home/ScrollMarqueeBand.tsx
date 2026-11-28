"use client";

import { useRef } from "react";
import * as m from "motion/react-m";
import { useReducedMotion, useScroll, useTransform } from "motion/react";

const MARQUEE_ITEMS = [
  { label: "WEB & EDGE", dot: "bg-[#4285F4]" },
  { label: "AI AGENTS", dot: "bg-[#34A853]" },
  { label: "CLOUD & LINUX", dot: "bg-[#EA4335]" },
  { label: "ANDROID & COMPOSE", dot: "bg-[#FBBC04]" },
  { label: "RVCE OPEN SYSTEMS", dot: "bg-[#4285F4]" },
  { label: "BUILD CYCLE 2026–27", dot: "bg-[#34A853]" },
] as const;

function MarqueeSequence({ prefix }: { prefix: string }) {
  return (
    <>
      {MARQUEE_ITEMS.map((item) => (
        <span
          key={`${prefix}-${item.label}`}
          className="inline-flex shrink-0 items-center gap-4 whitespace-nowrap font-mono text-xs font-semibold tracking-[0.14em] text-ink-muted"
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${item.dot}`}
          />
          <span>{item.label}</span>
        </span>
      ))}
    </>
  );
}

/**
 * Scroll-coupled horizontal ticker band that scrubs smoothly as the user scrolls past.
 * Renders a static centered line under prefers-reduced-motion.
 */
export function ScrollMarqueeBand() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  return (
    <div
      ref={containerRef}
      aria-label="Chapter technical tracks and build cycle"
      className="relative overflow-hidden border-y border-hairline bg-surface-muted/30 py-3.5 select-none"
    >
      {/* Static centered fallback when prefers-reduced-motion is active */}
      <div className="mx-auto hidden max-w-[1440px] flex-wrap items-center justify-center gap-x-5 gap-y-2 px-5 motion-reduce:flex">
        <MarqueeSequence prefix="static" />
      </div>

      {/* Scroll-scrubbed horizontal track */}
      <m.div
        style={prefersReducedMotion ? undefined : { x }}
        className="flex w-max items-center gap-5 px-5 will-change-transform motion-reduce:hidden"
      >
        <MarqueeSequence prefix="a" />
        <MarqueeSequence prefix="b" />
        <MarqueeSequence prefix="c" />
      </m.div>
    </div>
  );
}
