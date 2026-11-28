"use client";

import { useRef, type ReactNode } from "react";
import * as m from "motion/react-m";
import { useReducedMotion, useScroll, useTransform } from "motion/react";

interface RecapParallaxGridProps {
  children: ReactNode;
  className?: string;
}

/**
 * Lightweight scroll-scrubbed depth container for the 3-card LatestRecap photo strip.
 * Smoothly scrubs scale [0.95 -> 1] and y [28 -> 0] as the strip enters the viewport.
 * Automatically disabled under prefers-reduced-motion.
 */
export function RecapParallaxGrid({
  children,
  className = "",
}: RecapParallaxGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [28, 0]);

  return (
    <div ref={ref}>
      <m.div
        style={prefersReducedMotion ? undefined : { scale, y }}
        className={`will-change-transform motion-reduce:transform-none ${className}`.trim()}
      >
        {children}
      </m.div>
    </div>
  );
}
