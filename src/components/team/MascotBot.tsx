"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import * as m from "motion/react-m";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PortraitMask, PortraitMotif } from "@/data/team";
import type { AccentColor } from "@/lib/accents";

interface MascotBotProps {
  name: string;
  mask: PortraitMask;
  motif: PortraitMotif;
  accentColor: AccentColor;
  isCoreLead?: boolean;
  seed?: number;
  tabIndex?: number;
  className?: string;
}

const MASCOT_PALETTE: Record<
  AccentColor,
  {
    top: string;
    bottom: string;
    rim: string;
    eye: string;
  }
> = {
  blue: {
    top: "#4285F4",
    bottom: "#1765CC",
    rim: "#A8C7FA",
    eye: "#FFFFFF",
  },
  green: {
    top: "#34A853",
    bottom: "#137333",
    rim: "#A8DAB5",
    eye: "#FFFFFF",
  },
  red: {
    top: "#EA4335",
    bottom: "#C5221F",
    rim: "#FAD2CF",
    eye: "#FFFFFF",
  },
  yellow: {
    // Strictly #111827 dark ink eyes on Google Yellow for crisp contrast
    top: "#FDD663",
    bottom: "#F9AB00",
    rim: "#FEF7E0",
    eye: "#111827",
  },
};

const EYE_PERSONALITY: Record<
  PortraitMotif,
  { eyeHeight: number; tilt: number }
> = {
  orbit: { eyeHeight: 16, tilt: 4 },
  grid: { eyeHeight: 15, tilt: -4 },
  prism: { eyeHeight: 16, tilt: 4 },
  stack: { eyeHeight: 14, tilt: -4 },
  nodes: { eyeHeight: 15, tilt: 4 },
  wave: { eyeHeight: 17, tilt: -4 },
  terminal: { eyeHeight: 15, tilt: 4 },
  mesh: { eyeHeight: 14, tilt: -4 },
  compass: { eyeHeight: 16, tilt: -4 },
  kinetic: { eyeHeight: 15, tilt: 4 },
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

function MascotBody({
  mask,
  gradId,
  rimColor,
}: {
  mask: PortraitMask;
  gradId: string;
  rimColor: string;
}) {
  if (mask === "hexagon") {
    return (
      <path
        d="M34 14H86C91.5 14 96.5 17 99.2 21.8L113.5 47.2C116.2 52 116.2 58 113.5 62.8L99.2 88.2C96.5 93 91.5 96 86 96H34C28.5 96 23.5 93 20.8 88.2L6.5 62.8C3.8 58 3.8 52 6.5 47.2L20.8 21.8C23.5 17 28.5 14 34 14Z"
        transform="translate(0 5)"
        fill={`url(#${gradId})`}
        stroke={rimColor}
        strokeOpacity="0.35"
        strokeWidth="2.5"
      />
    );
  }
  if (mask === "arch") {
    return (
      <path
        d="M14 98V56C14 30.6 34.6 10 60 10C85.4 10 106 30.6 106 56V98C106 104.6 100.6 110 94 110H26C19.4 110 14 104.6 14 98Z"
        fill={`url(#${gradId})`}
        stroke={rimColor}
        strokeOpacity="0.35"
        strokeWidth="2.5"
      />
    );
  }
  if (mask === "clover") {
    return (
      <path
        d="M60 14C43 8 21 17 17 34C12 50 19 56 19 60C19 64 12 70 17 86C21 103 43 112 60 106C77 112 99 103 103 86C108 70 101 64 101 60C101 56 108 50 103 34C99 17 77 8 60 14Z"
        fill={`url(#${gradId})`}
        stroke={rimColor}
        strokeOpacity="0.35"
        strokeWidth="2.5"
      />
    );
  }
  if (mask === "scallop") {
    return (
      <path
        d="M60 8C67 8 71 15 77 17C83 19 91 16 96 21C101 26 98 34 100 40C102 46 110 50 110 57C110 64 103 68 101 74C99 80 102 88 97 93C92 98 84 95 78 97C72 99 68 107 60 107C52 107 48 99 42 97C36 95 28 98 23 93C18 88 21 80 19 74C17 68 10 64 10 57C10 50 18 46 20 40C22 34 19 26 24 21C29 16 37 19 43 17C49 15 53 8 60 8Z"
        fill={`url(#${gradId})`}
        stroke={rimColor}
        strokeOpacity="0.35"
        strokeWidth="2.5"
      />
    );
  }
  if (mask === "circle") {
    return (
      <circle
        cx="60"
        cy="60"
        r="50"
        fill={`url(#${gradId})`}
        stroke={rimColor}
        strokeOpacity="0.35"
        strokeWidth="2.5"
      />
    );
  }
  return (
    <rect
      x="12"
      y="12"
      width="96"
      height="96"
      rx="32"
      fill={`url(#${gradId})`}
      stroke={rimColor}
      strokeOpacity="0.35"
      strokeWidth="2.5"
    />
  );
}

/**
 * Interactive Material 3 Expressive geometric mascot bot for RVCE Chapter Passes.
 * Uses the exact rounded M3 silhouettes, glossy highlight arc, minimal pill eyes,
 * and 4-color Google chin dots — paired with 60fps cursor eye-tracking,
 * squash-and-stretch click hop, hover tilt, and staggered natural blinks.
 */
export function MascotBot({
  name,
  mask,
  motif,
  accentColor,
  isCoreLead = false,
  seed = 1,
  tabIndex = 0,
  className = "h-14 w-14",
}: MascotBotProps) {
  const reactId = useId();
  const prefersReducedMotion = useReducedMotion();
  const botRef = useRef<HTMLButtonElement>(null);
  const [isHopping, setIsHopping] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  const gradId = `gdg-mascot-grad-${reactId.replace(/:/g, "")}`;
  const colors = MASCOT_PALETTE[accentColor];
  const personality = EYE_PERSONALITY[motif];

  const rawEyeX = useMotionValue(0);
  const rawEyeY = useMotionValue(0);
  const eyeX = useSpring(rawEyeX, { stiffness: 320, damping: 24 });
  const eyeY = useSpring(rawEyeY, { stiffness: 320, damping: 24 });

  // Desktop cursor eye-tracking (±7.5 X / ±5.5 Y in 120×120 viewBox = ±3.5px X / ±2.5px Y at 56px)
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

      const scale = Math.min(1, dist / 160);
      const nx = (dx / dist) * scale;
      const ny = (dy / dist) * scale;

      rawEyeX.set(Math.max(-7.5, Math.min(7.5, nx * 7.5)));
      rawEyeY.set(Math.max(-5.5, Math.min(5.5, ny * 5.5)));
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
        prefersReducedMotion ? undefined : { y: -3, rotate: personality.tilt }
      }
      transition={{ type: "spring", stiffness: 360, damping: 20 }}
      className={`relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4] ${className}`}
    >
      <m.svg
        viewBox="0 0 120 120"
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
        <defs>
          <linearGradient
            id={gradId}
            x1="16"
            y1="10"
            x2="104"
            y2="112"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={colors.top} />
            <stop offset="100%" stopColor={colors.bottom} />
          </linearGradient>
        </defs>

        <MascotBody mask={mask} gradId={gradId} rimColor={colors.rim} />

        {/* Subtle glossy upper highlight arc */}
        <ellipse
          cx="48"
          cy="30"
          rx="20"
          ry="7"
          fill="#FFFFFF"
          fillOpacity="0.18"
        />

        {/* Expressive Minimal Pill Eyes (60fps cursor tracking + staggered blink) */}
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
            style={{ transformOrigin: "60px 58px" }}
          >
            <rect
              x="43"
              y={58 - personality.eyeHeight / 2}
              width="8.5"
              height={personality.eyeHeight}
              rx="4.25"
              fill={colors.eye}
            />
            <rect
              x="64.5"
              y={58 - personality.eyeHeight / 2}
              width="8.5"
              height={personality.eyeHeight}
              rx="4.25"
              fill={colors.eye}
            />
          </m.g>
        </m.g>

        {/* Core-Lead 4-Color Google Signature Dots */}
        {isCoreLead && (
          <g>
            <circle cx="45" cy="90" r="3" fill="#A8C7FA" />
            <circle cx="55" cy="90" r="3" fill="#F28B82" />
            <circle cx="65" cy="90" r="3" fill="#FBBC04" />
            <circle cx="75" cy="90" r="3" fill="#81C995" />
          </g>
        )}
      </m.svg>
    </m.button>
  );
}
