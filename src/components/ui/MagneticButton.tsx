"use client";

import type { PointerEvent, ReactNode } from "react";
import * as m from "motion/react-m";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  maxOffset?: number;
}

/**
 * Subtle desktop magnetic wrapper for primary CTAs.
 * Pulls up to ±7px toward the mouse pointer on hover and springs back on leave.
 * Strictly a no-op on touch devices and under prefers-reduced-motion.
 */
export function MagneticButton({
  children,
  className = "",
  maxOffset = 7,
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 260, damping: 18 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18 });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;

    rawX.set(Math.max(-maxOffset, Math.min(maxOffset, nx * maxOffset)));
    rawY.set(Math.max(-maxOffset, Math.min(maxOffset, ny * maxOffset)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <m.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x, y }}
      className={`inline-flex ${className}`.trim()}
    >
      {children}
    </m.div>
  );
}
