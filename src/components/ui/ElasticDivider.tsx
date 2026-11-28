"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";

interface ElasticDividerProps {
  className?: string;
}

const REST_Y = 20;
const MAX_DEFLECTION = 18;

/**
 * Interactive 1px elastic hairline divider rendered as a quadratic Bézier SVG path.
 * Bends subtly toward pointer movement (clamped ±18px) and snaps back with damped spring physics.
 * Automatically degrades to a static 1px hairline under prefers-reduced-motion.
 */
export function ElasticDivider({ className = "" }: ElasticDividerProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const widthRef = useRef<number>(1200);
  const cxRef = useRef<number>(600);

  const rawCy = useMotionValue(REST_Y);
  const springCy = useSpring(rawCy, {
    stiffness: 420,
    damping: 14,
    mass: 0.6,
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updatePath = (cy: number) => {
      const path = pathRef.current;
      if (!path) return;
      const w = widthRef.current;
      const cx = cxRef.current;
      path.setAttribute(
        "d",
        `M 0 ${REST_Y} Q ${cx.toFixed(1)} ${cy.toFixed(2)} ${w} ${REST_Y}`
      );
    };

    const syncWidth = () => {
      const nextWidth = Math.max(container.clientWidth, 1);
      widthRef.current = nextWidth;
      cxRef.current = nextWidth / 2;
      const svg = container.querySelector("svg");
      if (svg) {
        svg.setAttribute("viewBox", `0 0 ${nextWidth} 40`);
      }
      updatePath(springCy.get());
    };

    syncWidth();
    const ro = new ResizeObserver(syncWidth);
    ro.observe(container);

    const unsubscribe = springCy.on("change", updatePath);

    return () => {
      unsubscribe();
      ro.disconnect();
    };
  }, [springCy]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    const offsetY = event.clientY - rect.top - REST_Y;
    const clampedOffset = Math.max(
      -MAX_DEFLECTION,
      Math.min(MAX_DEFLECTION, offsetY)
    );
    cxRef.current = x;
    rawCy.set(REST_Y + clampedOffset);
  };

  const handlePointerLeave = () => {
    if (prefersReducedMotion) return;
    rawCy.set(REST_Y);
  };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative z-20 -my-5 flex h-10 w-full items-center overflow-visible ${className}`.trim()}
    >
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="h-10 w-full overflow-visible"
      >
        <path
          ref={pathRef}
          d={`M 0 ${REST_Y} Q 600 ${REST_Y} 1200 ${REST_Y}`}
          fill="none"
          stroke="var(--hairline)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
