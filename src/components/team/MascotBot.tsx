"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import * as m from "motion/react-m";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PortraitMask } from "@/data/team";
import type { AccentColor } from "@/lib/accents";

interface MascotBotProps {
  name: string;
  mask: PortraitMask;
  accentColor: AccentColor;
  seed?: number;
  tabIndex?: number;
  className?: string;
}

const BOT_PALETTE: Record<
  AccentColor,
  { body: string; highlight: string; pillBg: string; eyeStroke: string }
> = {
  blue: {
    body: "#1A73E8",
    highlight: "#4285F4",
    pillBg: "#FFFFFF",
    eyeStroke: "none",
  },
  green: {
    body: "#137333",
    highlight: "#34A853",
    pillBg: "#FFFFFF",
    eyeStroke: "none",
  },
  red: {
    body: "#C5221F",
    highlight: "#EA4335",
    pillBg: "#FFFFFF",
    eyeStroke: "none",
  },
  yellow: {
    body: "#FBBC04",
    highlight: "#FDD663",
    pillBg: "#111827",
    eyeStroke: "#111827",
  },
};

// Single shared passive window pointermove dispatcher for 60fps zero-re-render eye tracking
type PointerListener = (clientX: number, clientY: number) => void;
const pointerSubscribers = new Set<PointerListener>();
let globalPointerAttached = false;

function handleGlobalPointerMove(event: PointerEvent) {
  if (event.pointerType !== "mouse") return;
  const x = event.clientX;
  const y = event.clientY;
  pointerSubscribers.forEach((fn) => fn(x, y));
}

function subscribeGlobalPointer(listener: PointerListener): () => void {
  pointerSubscribers.add(listener);
  if (!globalPointerAttached && typeof window !== "undefined") {
    window.addEventListener("pointermove", handleGlobalPointerMove, {
      passive: true,
    });
    globalPointerAttached = true;
  }
  return () => {
    pointerSubscribers.delete(listener);
    if (
      pointerSubscribers.size === 0 &&
      globalPointerAttached &&
      typeof window !== "undefined"
    ) {
      window.removeEventListener("pointermove", handleGlobalPointerMove);
      globalPointerAttached = false;
    }
  };
}

function MascotShape({
  mask,
  body,
  highlight,
}: {
  mask: PortraitMask;
  body: string;
  highlight: string;
}) {
  switch (mask) {
    case "hexagon":
      return (
        <>
          <path
            d="M32 4 L55 17.5 C57 18.6 58 20.7 58 23 V41 C58 43.3 57 45.4 55 46.5 L32 60 L9 46.5 C7 45.4 6 43.3 6 41 V23 C6 20.7 7 18.6 9 17.5 Z"
            fill={body}
          />
          <path
            d="M32 9 L51 20 V31 C43 26 21 26 13 31 V20 Z"
            fill={highlight}
            fillOpacity="0.45"
          />
        </>
      );
    case "arch":
      return (
        <>
          <path
            d="M11 54 V28 C11 15.8 20.4 6 32 6 C43.6 6 53 15.8 53 28 V54 C53 56.8 50.8 59 48 59 H16 C13.2 59 11 56.8 11 54 Z"
            fill={body}
          />
          <path
            d="M16 28 C16 18.8 23.2 11 32 11 C40.8 11 48 18.8 48 28 V32 H16 Z"
            fill={highlight}
            fillOpacity="0.45"
          />
        </>
      );
    case "squircle":
      return (
        <>
          <rect x="7" y="7" width="50" height="50" rx="16" fill={body} />
          <rect
            x="12"
            y="11"
            width="40"
            height="19"
            rx="10"
            fill={highlight}
            fillOpacity="0.45"
          />
        </>
      );
    case "clover":
      return (
        <>
          <circle cx="22" cy="22" r="15" fill={body} />
          <circle cx="42" cy="22" r="15" fill={body} />
          <circle cx="22" cy="42" r="15" fill={body} />
          <circle cx="42" cy="42" r="15" fill={body} />
          <rect x="16" y="16" width="32" height="32" rx="8" fill={body} />
          <circle cx="23" cy="21" r="8" fill={highlight} fillOpacity="0.45" />
          <circle cx="41" cy="21" r="8" fill={highlight} fillOpacity="0.45" />
        </>
      );
    case "scallop":
      return (
        <>
          <rect x="10" y="10" width="44" height="44" rx="13" fill={body} />
          <rect
            x="10"
            y="10"
            width="44"
            height="44"
            rx="13"
            transform="rotate(45 32 32)"
            fill={body}
          />
          <circle cx="32" cy="24" r="14" fill={highlight} fillOpacity="0.4" />
        </>
      );
    case "circle":
    default:
      return (
        <>
          <circle cx="32" cy="32" r="26" fill={body} />
          <path
            d="M14 25 C18 14 46 14 50 25 Z"
            fill={highlight}
            fillOpacity="0.45"
          />
        </>
      );
  }
}

/**
 * Interactive flat Material 3 geometric mascot bot for RVCE Chapter Passes.
 * Features 60fps cursor eye-tracking (single passive window listener, zero re-renders),
 * squash-and-stretch hop on click/tap, hover tilt, and staggered natural blinks.
 */
export function MascotBot({
  name,
  mask,
  accentColor,
  seed = 1,
  tabIndex = 0,
  className = "h-14 w-14",
}: MascotBotProps) {
  const prefersReducedMotion = useReducedMotion();
  const botRef = useRef<HTMLButtonElement>(null);
  const [isHopping, setIsHopping] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  const rawEyeX = useMotionValue(0);
  const rawEyeY = useMotionValue(0);
  const eyeX = useSpring(rawEyeX, { stiffness: 320, damping: 24 });
  const eyeY = useSpring(rawEyeY, { stiffness: 320, damping: 24 });

  // Desktop cursor eye-tracking clamped to ±3.5px X and ±2.5px Y
  useEffect(() => {
    if (prefersReducedMotion) {
      rawEyeX.set(0);
      rawEyeY.set(0);
      return;
    }

    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    const unsubscribe = subscribeGlobalPointer((clientX, clientY) => {
      const el = botRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist < 1) {
        rawEyeX.set(0);
        rawEyeY.set(0);
        return;
      }

      // Smoothly ramp from 0 near center to full ±3.5 / ±2.5 deflection at ~160px
      const scale = Math.min(1, dist / 160);
      const nx = (dx / dist) * scale;
      const ny = (dy / dist) * scale;

      rawEyeX.set(Math.max(-3.5, Math.min(3.5, nx * 3.5)));
      rawEyeY.set(Math.max(-2.5, Math.min(2.5, ny * 2.5)));
    });

    return unsubscribe;
  }, [prefersReducedMotion, rawEyeX, rawEyeY]);

  // Occasional staggered blink every 4–6s
  useEffect(() => {
    if (prefersReducedMotion) return;

    let blinkTimer = 0;
    let resetTimer = 0;
    let step = 0;

    const scheduleNextBlink = () => {
      const baseDelay = 4000 + ((seed * 733 + step * 521) % 2000);
      step += 1;
      blinkTimer = window.setTimeout(() => {
        setIsBlinking(true);
        resetTimer = window.setTimeout(() => {
          setIsBlinking(false);
          scheduleNextBlink();
        }, 160);
      }, baseDelay);
    };

    // Stagger initial blink per mascot so cards never blink in unison
    const initialDelay = 1600 + ((seed * 617) % 3400);
    blinkTimer = window.setTimeout(() => {
      setIsBlinking(true);
      resetTimer = window.setTimeout(() => {
        setIsBlinking(false);
        scheduleNextBlink();
      }, 160);
    }, initialDelay);

    return () => {
      window.clearTimeout(blinkTimer);
      window.clearTimeout(resetTimer);
    };
  }, [prefersReducedMotion, seed]);

  const triggerHop = () => {
    if (prefersReducedMotion) return;
    setIsHopping(false);
    requestAnimationFrame(() => {
      setIsHopping(true);
    });
  };

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    triggerHop();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      event.stopPropagation();
      triggerHop();
    }
  };

  const palette = BOT_PALETTE[accentColor];
  const hoverRotate = seed % 2 === 0 ? 4 : -4;

  return (
    <m.button
      ref={botRef}
      type="button"
      tabIndex={tabIndex}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      aria-label={`Say hi to ${name}'s mascot`}
      title={`Poke ${name.split(" ")[0]}'s mascot`}
      whileHover={
        prefersReducedMotion ? undefined : { y: -3, rotate: hoverRotate }
      }
      transition={{ type: "spring", stiffness: 360, damping: 20 }}
      className={`relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4] ${className}`}
    >
      <m.svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        animate={
          isHopping && !prefersReducedMotion
            ? {
                y: [0, -11, 0],
                scaleX: [1, 0.88, 1.1, 1],
                scaleY: [1, 1.14, 0.9, 1],
              }
            : { y: 0, scaleX: 1, scaleY: 1 }
        }
        transition={{
          duration: 0.38,
          ease: [0.22, 1, 0.36, 1],
        }}
        onAnimationComplete={() => {
          if (isHopping) setIsHopping(false);
        }}
        style={{ transformOrigin: "50% 85%" }}
        className="h-full w-full overflow-visible"
      >
        {/* Flat M3 Geometric Body (Zero Blur / Zero Neon Glow) */}
        <MascotShape
          mask={mask}
          body={palette.body}
          highlight={palette.highlight}
        />

        {/* Cursor-Tracking & Staggered-Blink Eyes Group */}
        <m.g
          style={
            prefersReducedMotion
              ? undefined
              : {
                  x: eyeX,
                  y: eyeY,
                }
          }
        >
          <m.g
            animate={
              isBlinking && !prefersReducedMotion
                ? { scaleY: [1, 0.1, 1] }
                : { scaleY: 1 }
            }
            transition={{ duration: 0.14, ease: "easeInOut" }}
            style={{ transformOrigin: "32px 27.5px" }}
          >
            {/* Left Eye */}
            <circle
              cx="23.5"
              cy="27.5"
              r="5.6"
              fill="#FFFFFF"
              stroke={palette.eyeStroke}
              strokeWidth={palette.eyeStroke === "none" ? 0 : 1}
            />
            <circle cx="23.5" cy="27.5" r="2.7" fill="#111827" />
            <circle cx="24.6" cy="26.3" r="0.95" fill="#FFFFFF" />

            {/* Right Eye */}
            <circle
              cx="40.5"
              cy="27.5"
              r="5.6"
              fill="#FFFFFF"
              stroke={palette.eyeStroke}
              strokeWidth={palette.eyeStroke === "none" ? 0 : 1}
            />
            <circle cx="40.5" cy="27.5" r="2.7" fill="#111827" />
            <circle cx="41.6" cy="26.3" r="0.95" fill="#FFFFFF" />
          </m.g>
        </m.g>

        {/* Crisp 4-Color Google Dot Bar */}
        <rect
          x="18.5"
          y="40.5"
          width="27"
          height="7.5"
          rx="3.75"
          fill={palette.pillBg}
        />
        <circle cx="23.5" cy="44.25" r="2" fill="#4285F4" />
        <circle cx="29.2" cy="44.25" r="2" fill="#EA4335" />
        <circle cx="34.8" cy="44.25" r="2" fill="#FBBC04" />
        <circle cx="40.5" cy="44.25" r="2" fill="#34A853" />
      </m.svg>
    </m.button>
  );
}
