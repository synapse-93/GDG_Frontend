"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import * as m from "motion/react-m";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { MotionValue } from "motion/react";

interface EventArtworkProps {
  slug: string;
  className?: string;
}

// Single shared passive window pointermove dispatcher for 60fps zero-re-render eye tracking
type PointerListener = (clientX: number, clientY: number) => void;
const eventBotSubscribers = new Set<PointerListener>();
let eventBotPointerAttached = false;

function handleGlobalPointerMove(event: PointerEvent) {
  if (event.pointerType !== "mouse") return;
  const x = event.clientX;
  const y = event.clientY;
  eventBotSubscribers.forEach((fn) => fn(x, y));
}

function subscribeGlobalPointer(listener: PointerListener): () => void {
  eventBotSubscribers.add(listener);
  if (!eventBotPointerAttached && typeof window !== "undefined") {
    window.addEventListener("pointermove", handleGlobalPointerMove, {
      passive: true,
    });
    eventBotPointerAttached = true;
  }
  return () => {
    eventBotSubscribers.delete(listener);
    if (
      eventBotSubscribers.size === 0 &&
      eventBotPointerAttached &&
      typeof window !== "undefined"
    ) {
      window.removeEventListener("pointermove", handleGlobalPointerMove);
      eventBotPointerAttached = false;
    }
  };
}

interface BotFaceProps {
  uid: string;
  eyeX: MotionValue<number>;
  eyeY: MotionValue<number>;
  isBlinking: boolean;
  reduced: boolean;
}

/**
 * Tux-Bot (linux-and-systems-night):
 * Rounded M3 dome chassis in deep charcoal (#151513), clean white inner belly arch,
 * big expressive white eyes with cursor-tracking dark pupils, golden-yellow (#FBBC05) beak & feet,
 * and a tiny crisp green `>_` terminal badge pinned to its side.
 */
function TuxBotSvg({ uid, eyeX, eyeY, isBlinking, reduced }: BotFaceProps) {
  return (
    <>
      <defs>
        <linearGradient
          id={`${uid}-body`}
          x1="20"
          y1="12"
          x2="96"
          y2="108"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#262A33" />
          <stop offset="100%" stopColor="#151513" />
        </linearGradient>
        <linearGradient
          id={`${uid}-gold`}
          x1="44"
          y1="52"
          x2="72"
          y2="114"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FDD663" />
          <stop offset="100%" stopColor="#FBBC05" />
        </linearGradient>
      </defs>

      {/* Tiny Golden-Yellow Feet Peeking at Bottom */}
      <rect x="33" y="99" width="18" height="10" rx="5" fill={`url(#${uid}-gold)`} />
      <rect x="65" y="99" width="18" height="10" rx="5" fill={`url(#${uid}-gold)`} />

      {/* Rounded M3 Pill/Dome Chassis in Deep Charcoal (#151513) */}
      <path
        d="M20 92 V54 C20 29.7 37.9 12 58 12 C78.1 12 96 29.7 96 54 V92 C96 99.7 89.7 106 82 106 H34 C26.3 106 20 99.7 20 92 Z"
        fill={`url(#${uid}-body)`}
        stroke="#FFFFFF"
        strokeOpacity="0.32"
        strokeWidth="2.4"
      />

      {/* Glossy Upper Highlight Arc (MascotBot DNA) */}
      <ellipse
        cx="48"
        cy="26"
        rx="18"
        ry="6"
        fill="#FFFFFF"
        fillOpacity="0.16"
      />

      {/* Clean White Inner Belly Arch */}
      <path
        d="M34 103 V74 C34 61.8 44.7 54 58 54 C71.3 54 82 61.8 82 74 V103 H34 Z"
        fill="#FFFFFF"
      />

      {/* Big Expressive White Eyes + Cursor-Tracking Dark Pupils */}
      <m.g
        animate={
          isBlinking && !reduced ? { scaleY: [1, 0.1, 1] } : { scaleY: 1 }
        }
        transition={{ duration: 0.14, ease: "easeInOut" }}
        style={{ transformOrigin: "58px 42px" }}
      >
        <circle cx="46" cy="42" r="8.5" fill="#FFFFFF" />
        <circle cx="70" cy="42" r="8.5" fill="#FFFFFF" />

        <m.g style={reduced ? undefined : { x: eyeX, y: eyeY }}>
          <circle cx="46" cy="42" r="4.2" fill="#151513" />
          <circle cx="47.5" cy="40.3" r="1.4" fill="#FFFFFF" />

          <circle cx="70" cy="42" r="4.2" fill="#151513" />
          <circle cx="71.5" cy="40.3" r="1.4" fill="#FFFFFF" />
        </m.g>
      </m.g>

      {/* Crisp Geometric Golden-Yellow (#FBBC05) Beak */}
      <path
        d="M49 53.5 C49 50.5 53 49 58 49 C63 49 67 50.5 67 53.5 C67 56.8 62 60.5 58 60.5 C54 60.5 49 56.8 49 53.5 Z"
        fill={`url(#${uid}-gold)`}
      />

      {/* Tiny Crisp Green `>_` Terminal Badge Pinned to Side */}
      <g
        style={{ transformOrigin: "96px 76px" }}
        className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:translate-x-1 motion-reduce:transform-none"
      >
        <rect
          x="80"
          y="63"
          width="32"
          height="24"
          rx="8"
          fill="#34A853"
          stroke="#FFFFFF"
          strokeOpacity="0.6"
          strokeWidth="2"
        />
        <path
          d="M89 71 L94 75 L89 79"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="97" y="77.5" width="7" height="2.4" rx="1.2" fill="#FFFFFF" />
      </g>
    </>
  );
}

/**
 * Agent-Bot (autonomous-ai-agents-workshop):
 * Expressive M3 rounded clover/squircle bot in vibrant light-green/emerald,
 * big cursor-tracking eyes, playful top antenna tipped with a yellow (#FBBC05) dot
 * that wobbles on hover, and 2 crisp floating geometric mini-nodes (#4285F4, #EA4335).
 */
function AgentBotSvg({ uid, eyeX, eyeY, isBlinking, reduced }: BotFaceProps) {
  return (
    <>
      <defs>
        <linearGradient
          id={`${uid}-body`}
          x1="20"
          y1="24"
          x2="100"
          y2="112"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#81C995" />
          <stop offset="100%" stopColor="#34A853" />
        </linearGradient>
      </defs>

      {/* Playful Top Antenna Tipped with Golden-Yellow (#FBBC05) Dot */}
      <g
        style={{ transformOrigin: "60px 30px" }}
        className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-12 motion-reduce:transform-none"
      >
        <line
          x1="60"
          y1="30"
          x2="60"
          y2="15"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle
          cx="60"
          cy="12"
          r="6.5"
          fill="#FBBC05"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
      </g>

      {/* Floating Geometric Mini-Node 1: Blue (#4285F4) Left */}
      <g className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1 group-hover:-translate-y-1.5 motion-reduce:transform-none">
        <rect
          x="6"
          y="38"
          width="16"
          height="16"
          rx="5"
          transform="rotate(-12 14 46)"
          fill="#4285F4"
          stroke="#FFFFFF"
          strokeOpacity="0.7"
          strokeWidth="1.8"
        />
        <circle cx="14" cy="46" r="2.5" fill="#FFFFFF" />
      </g>

      {/* Floating Geometric Mini-Node 2: Red (#EA4335) Right */}
      <g className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:translate-y-1.5 motion-reduce:transform-none">
        <circle
          cx="106"
          cy="80"
          r="8.5"
          fill="#EA4335"
          stroke="#FFFFFF"
          strokeOpacity="0.7"
          strokeWidth="1.8"
        />
        <circle cx="106" cy="80" r="2.6" fill="#FFFFFF" />
      </g>

      {/* Expressive M3 Rounded Clover Chassis */}
      <path
        d="M60 28 C44 23 24 31 20 47 C16 61 22 66 22 70 C22 74 16 79 20 93 C24 109 44 115 60 110 C76 115 96 109 100 93 C104 79 98 74 98 70 C98 66 104 61 100 47 C96 31 76 23 60 28 Z"
        fill={`url(#${uid}-body)`}
        stroke="#FFFFFF"
        strokeOpacity="0.48"
        strokeWidth="2.4"
      />

      {/* Glossy Upper Highlight Arc */}
      <ellipse
        cx="49"
        cy="42"
        rx="17"
        ry="5.5"
        fill="#FFFFFF"
        fillOpacity="0.22"
      />

      {/* Big Expressive White Eyes + Cursor-Tracking Dark Pupils */}
      <m.g
        animate={
          isBlinking && !reduced ? { scaleY: [1, 0.1, 1] } : { scaleY: 1 }
        }
        transition={{ duration: 0.14, ease: "easeInOut" }}
        style={{ transformOrigin: "60px 67px" }}
      >
        <circle cx="47" cy="67" r="9.5" fill="#FFFFFF" />
        <circle cx="73" cy="67" r="9.5" fill="#FFFFFF" />

        <m.g style={reduced ? undefined : { x: eyeX, y: eyeY }}>
          <circle cx="47" cy="67" r="4.6" fill="#151513" />
          <circle cx="48.6" cy="65.2" r="1.5" fill="#FFFFFF" />

          <circle cx="73" cy="67" r="4.6" fill="#151513" />
          <circle cx="74.6" cy="65.2" r="1.5" fill="#FFFFFF" />
        </m.g>
      </m.g>

      {/* Friendly Minimal Pill Smile */}
      <path
        d="M51 86 C54 90.5 66 90.5 69 86"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </>
  );
}

/**
 * Edge-Bot (web-performance-and-edge-architecture):
 * Expressive M3 rounded square bot in bright sky-blue/white contrast,
 * big cursor-tracking eyes peering through sleek dark geometric visor shades,
 * a crisp segmented smile, and a tiny green (#34A853) `100` tag tilted at top-right.
 */
function EdgeBotSvg({ uid, eyeX, eyeY, isBlinking, reduced }: BotFaceProps) {
  return (
    <>
      <defs>
        <linearGradient
          id={`${uid}-body`}
          x1="16"
          y1="18"
          x2="100"
          y2="110"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#A8C7FA" />
        </linearGradient>
      </defs>

      {/* Expressive M3 Rounded Square Chassis in Bright Sky-Blue / White Contrast */}
      <rect
        x="16"
        y="22"
        width="84"
        height="84"
        rx="28"
        fill={`url(#${uid}-body)`}
        stroke="#FFFFFF"
        strokeOpacity="0.8"
        strokeWidth="2.5"
      />

      {/* Subtle Glossy Upper Highlight Arc */}
      <ellipse
        cx="46"
        cy="34"
        rx="18"
        ry="5.5"
        fill="#FFFFFF"
        fillOpacity="0.6"
      />

      {/* Sleek Dark Geometric Visor Shades */}
      <rect
        x="26"
        y="46"
        width="64"
        height="26"
        rx="13"
        fill="#151513"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="1.8"
      />
      {/* Diagonal Visor Sheen */}
      <path
        d="M36 49 L44 49 L38 69 L30 69 Z"
        fill="#FFFFFF"
        fillOpacity="0.12"
      />

      {/* Big Cursor-Tracking Eyes Peering Inside Visor */}
      <m.g
        animate={
          isBlinking && !reduced ? { scaleY: [1, 0.1, 1] } : { scaleY: 1 }
        }
        transition={{ duration: 0.14, ease: "easeInOut" }}
        style={{ transformOrigin: "58px 59px" }}
      >
        <circle cx="46" cy="59" r="7" fill="#FFFFFF" />
        <circle cx="70" cy="59" r="7" fill="#FFFFFF" />

        <m.g style={reduced ? undefined : { x: eyeX, y: eyeY }}>
          <circle cx="46" cy="59" r="3.4" fill="#1765CC" />
          <circle cx="47.2" cy="57.6" r="1.1" fill="#FFFFFF" />

          <circle cx="70" cy="59" r="3.4" fill="#1765CC" />
          <circle cx="71.2" cy="57.6" r="1.1" fill="#FFFFFF" />
        </m.g>
      </m.g>

      {/* Crisp Segmented Smile */}
      <g>
        <rect x="42" y="83" width="9" height="4.5" rx="2.25" fill="#1765CC" />
        <rect x="53.5" y="84.5" width="9" height="4.5" rx="2.25" fill="#1765CC" />
        <rect x="65" y="83" width="9" height="4.5" rx="2.25" fill="#1765CC" />
      </g>

      {/* Playful Tilted Green (#34A853) `100` Tag at Top-Right */}
      <g
        style={{ transformOrigin: "94px 26px" }}
        className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-6 group-hover:-translate-y-1 motion-reduce:transform-none"
      >
        <rect
          x="74"
          y="10"
          width="38"
          height="22"
          rx="8"
          transform="rotate(8 93 21)"
          fill="#34A853"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <text
          x="93"
          y="25"
          textAnchor="middle"
          transform="rotate(8 93 21)"
          fill="#FFFFFF"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="11.5"
          fontWeight="800"
          letterSpacing="-0.03em"
        >
          100
        </text>
      </g>
    </>
  );
}

function getSeedForSlug(slug: string): number {
  let acc = 1;
  for (let i = 0; i < slug.length; i++) {
    acc += slug.charCodeAt(i);
  }
  return acc;
}

/**
 * Interactive Material 3 Expressive Event Character Bots matching MascotBot DNA:
 * 60fps global cursor eye-tracking (useMotionValue + useSpring), staggered idle blink,
 * and playful squash-and-stretch bounce on hover/tap.
 */
export function EventArtwork({ slug, className = "h-24 w-24" }: EventArtworkProps) {
  const reactId = useId();
  const uid = `gdg-evbot-${reactId.replace(/:/g, "")}`;
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLDivElement>(null);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isBouncing, setIsBouncing] = useState(false);

  const seed = getSeedForSlug(slug);

  const rawEyeX = useMotionValue(0);
  const rawEyeY = useMotionValue(0);
  const eyeX = useSpring(rawEyeX, { stiffness: 320, damping: 24 });
  const eyeY = useSpring(rawEyeY, { stiffness: 320, damping: 24 });

  // 60fps zero-re-render cursor eye-tracking clamped tightly inside the sclera
  useEffect(() => {
    if (prefersReducedMotion) {
      rawEyeX.set(0);
      rawEyeY.set(0);
      return;
    }

    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    const unsubscribe = subscribeGlobalPointer((clientX, clientY) => {
      const el = containerRef.current;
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

      const scale = Math.min(1, dist / 180);
      const nx = (dx / dist) * scale;
      const ny = (dy / dist) * scale;

      rawEyeX.set(Math.max(-3.2, Math.min(3.2, nx * 3.2)));
      rawEyeY.set(Math.max(-2.6, Math.min(2.6, ny * 2.6)));
    });

    return unsubscribe;
  }, [prefersReducedMotion, rawEyeX, rawEyeY]);

  // Staggered idle blink every 4–6s
  useEffect(() => {
    if (prefersReducedMotion) return;

    let blinkTimer = 0;
    let resetTimer = 0;
    let step = 0;

    const scheduleNextBlink = () => {
      const delay = 4000 + ((seed * 613 + step * 479) % 2000);
      step += 1;
      blinkTimer = window.setTimeout(() => {
        setIsBlinking(true);
        resetTimer = window.setTimeout(() => {
          setIsBlinking(false);
          scheduleNextBlink();
        }, 160);
      }, delay);
    };

    const initialDelay = 1800 + ((seed * 509) % 3000);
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

  const triggerBounce = (event?: MouseEvent<HTMLDivElement>) => {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (prefersReducedMotion) return;
    setIsBouncing(false);
    requestAnimationFrame(() => {
      setIsBouncing(true);
    });
  };

  const botProps: BotFaceProps = {
    uid,
    eyeX,
    eyeY,
    isBlinking,
    reduced: prefersReducedMotion,
  };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      onClick={triggerBounce}
      className={`relative inline-flex shrink-0 cursor-pointer items-center justify-center select-none ${className}`.trim()}
    >
      <m.svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        whileHover={prefersReducedMotion ? undefined : { y: -4, rotate: -3 }}
        animate={
          isBouncing && !prefersReducedMotion
            ? {
                y: [0, -10, 0],
                scaleX: [1, 0.9, 1.08, 1],
                scaleY: [1, 1.12, 0.92, 1],
              }
            : { y: 0, scaleX: 1, scaleY: 1 }
        }
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        onAnimationComplete={() => {
          if (isBouncing) setIsBouncing(false);
        }}
        style={{ transformOrigin: "50% 85%" }}
        className="h-full w-full overflow-visible"
      >
        {slug === "autonomous-ai-agents-workshop" ? (
          <AgentBotSvg {...botProps} />
        ) : slug === "web-performance-and-edge-architecture" ? (
          <EdgeBotSvg {...botProps} />
        ) : (
          <TuxBotSvg {...botProps} />
        )}
      </m.svg>
    </div>
  );
}
