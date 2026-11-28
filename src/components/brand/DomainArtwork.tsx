"use client";

import { useId, type PointerEvent } from "react";
import * as m from "motion/react-m";
import {
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

export type DomainKey = "linux" | "cloud" | "ai" | "web" | "android" | "devfest";

export type DomainArtworkSize = "sm" | "md" | "lg" | "hero";
export type DomainArtworkTone = "auto" | "on-dark" | "on-yellow";

interface DomainArtworkProps {
  domain: DomainKey;
  size?: DomainArtworkSize;
  tone?: DomainArtworkTone;
  interactive?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<DomainArtworkSize, string> = {
  sm: "h-12 w-12",
  md: "h-20 w-20",
  lg: "h-28 w-28 sm:h-32 sm:w-32",
  hero: "h-36 w-36 sm:h-44 sm:w-44",
};

interface PhysicsProps {
  shiftX: MotionValue<number>;
  shiftY: MotionValue<number>;
  counterX: MotionValue<number>;
  needleRotate: MotionValue<number>;
  burstRotate: MotionValue<number>;
}

/**
 * Linux & Systems Night: Glossy M3 Tux-in-a-Container vector diagram.
 * Smooth gradients, soft translucent rims, glossy upper arc, minimal pill eyes — zero harsh outlines.
 */
function LinuxArtwork({
  uid,
  physics,
}: {
  uid: string;
  physics: PhysicsProps;
}) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="domain-artwork-svg h-full w-full"
    >
      <defs>
        <linearGradient id={`${uid}-box`} x1="16" y1="14" x2="124" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#262E3D" />
          <stop offset="100%" stopColor="#12161F" />
        </linearGradient>
        <linearGradient id={`${uid}-tux`} x1="24" y1="30" x2="72" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B4559" />
          <stop offset="100%" stopColor="#1A202C" />
        </linearGradient>
        <linearGradient id={`${uid}-red`} x1="74" y1="28" x2="118" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F28B82" />
          <stop offset="100%" stopColor="#EA4335" />
        </linearGradient>
        <linearGradient id={`${uid}-blue`} x1="74" y1="60" x2="118" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#669DF6" />
          <stop offset="100%" stopColor="#1A73E8" />
        </linearGradient>
        <linearGradient id={`${uid}-green`} x1="74" y1="88" x2="118" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#81C995" />
          <stop offset="100%" stopColor="#34A853" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="40" y1="54" x2="60" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDD663" />
          <stop offset="100%" stopColor="#F9AB00" />
        </linearGradient>
      </defs>

      {/* Smooth Glossy M3 Container Shell */}
      <rect
        x="10"
        y="16"
        width="120"
        height="108"
        rx="30"
        fill={`url(#${uid}-box)`}
        stroke="#FFFFFF"
        strokeOpacity="0.26"
        strokeWidth="2.2"
      />
      <ellipse cx="52" cy="28" rx="28" ry="6" fill="#FFFFFF" fillOpacity="0.12" />

      {/* Mascot-Style Glossy Tux Penguin Silhouette (Left) */}
      <m.g style={{ x: physics.counterX }}>
        <path
          d="M23 108V62C23 44 34 32 48 32C62 32 71 44 71 62V108C71 111 68.5 113 65.5 113H28.5C25.5 113 23 111 23 108Z"
          fill={`url(#${uid}-tux)`}
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="2"
        />
        <ellipse cx="44" cy="40" rx="11" ry="4" fill="#FFFFFF" fillOpacity="0.14" />
        {/* Soft White Belly Arch */}
        <path
          d="M32 110V76C32 66 39 59 48 59C57 59 63 66 63 76V110H32Z"
          fill="#FFFFFF"
          fillOpacity="0.92"
        />
        {/* Minimal Mascot Pill Eyes */}
        <rect x="38" y="45" width="4.8" height="9" rx="2.4" fill="#FFFFFF" />
        <rect x="51.2" y="45" width="4.8" height="9" rx="2.4" fill="#FFFFFF" />
        {/* Soft Pill Beak */}
        <rect x="41.5" y="56.5" width="12" height="6.5" rx="3.25" fill={`url(#${uid}-gold)`} />
        {/* Cozy Feet Pills */}
        <rect x="27" y="106" width="17" height="8" rx="4" fill={`url(#${uid}-gold)`} />
        <rect x="50" y="106" width="17" height="8" rx="4" fill={`url(#${uid}-gold)`} />
      </m.g>

      {/* Pointer-Reactive Namespace & Cgroup Stack Pills (Right) */}
      <m.g
        className="domain-artwork-float"
        style={{ x: physics.shiftX, y: physics.shiftY }}
      >
        {/* Shell Prompt Pill */}
        <rect
          x="77"
          y="31"
          width="42"
          height="23"
          rx="10"
          fill={`url(#${uid}-red)`}
          stroke="#FFFFFF"
          strokeOpacity="0.35"
          strokeWidth="1.8"
        />
        <path
          d="M89 39L94 42.5L89 46"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="98" y="44.5" width="10" height="2.6" rx="1.3" fill="#FFFFFF" />

        {/* PID Namespace Pill */}
        <rect
          x="77"
          y="61"
          width="42"
          height="20"
          rx="9"
          fill={`url(#${uid}-blue)`}
          stroke="#FFFFFF"
          strokeOpacity="0.3"
          strokeWidth="1.6"
        />
        <circle cx="87.5" cy="71" r="3" fill="#FFFFFF" />
        <rect x="95" y="69" width="16" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.9" />

        {/* Cgroup Limit Pill */}
        <rect
          x="77"
          y="88"
          width="42"
          height="20"
          rx="9"
          fill={`url(#${uid}-green)`}
          stroke="#FFFFFF"
          strokeOpacity="0.3"
          strokeWidth="1.6"
        />
        <circle cx="87.5" cy="98" r="3" fill="#FFFFFF" />
        <rect x="95" y="96" width="16" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.9" />
      </m.g>
    </svg>
  );
}

/**
 * Autonomous AI Agents Workshop: Glossy M3 Agentic Spark Core + Floating Tool-Calling Nodes.
 */
function AiArtwork({
  uid,
  physics,
}: {
  uid: string;
  physics: PhysicsProps;
}) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="domain-artwork-svg h-full w-full"
    >
      <defs>
        <linearGradient id={`${uid}-star`} x1="40" y1="14" x2="100" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7D6" />
          <stop offset="55%" stopColor="#FDD663" />
          <stop offset="100%" stopColor="#F9AB00" />
        </linearGradient>
        <linearGradient id={`${uid}-node1`} x1="14" y1="90" x2="48" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#669DF6" />
          <stop offset="100%" stopColor="#1A73E8" />
        </linearGradient>
        <linearGradient id={`${uid}-node2`} x1="53" y1="94" x2="87" y2="124" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DCF5E3" />
        </linearGradient>
        <linearGradient id={`${uid}-node3`} x1="92" y1="90" x2="126" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F28B82" />
          <stop offset="100%" stopColor="#EA4335" />
        </linearGradient>
      </defs>

      {/* Soft Translucent Tool-Call Connectors */}
      <path
        d="M52 56C36 58 31 72 31 92M88 56C104 58 109 72 109 92M70 84V98"
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Pointer-Reactive Tool Nodes */}
      <m.g style={{ x: physics.counterX }}>
        {/* Schema Node */}
        <rect
          x="13"
          y="92"
          width="36"
          height="30"
          rx="12"
          fill={`url(#${uid}-node1)`}
          stroke="#FFFFFF"
          strokeOpacity="0.4"
          strokeWidth="2"
        />
        <text
          x="31"
          y="112"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="12.5"
          fontWeight="800"
        >
          {"{ }"}
        </text>

        {/* Eval Check Node */}
        <rect
          x="53"
          y="96"
          width="34"
          height="28"
          rx="13"
          fill={`url(#${uid}-node2)`}
          stroke="#FFFFFF"
          strokeOpacity="0.6"
          strokeWidth="2"
        />
        <path
          d="M63.5 110L68 114.5L77 105.5"
          stroke="#137333"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Function Call Node */}
        <rect
          x="91"
          y="92"
          width="36"
          height="30"
          rx="12"
          fill={`url(#${uid}-node3)`}
          stroke="#FFFFFF"
          strokeOpacity="0.4"
          strokeWidth="2"
        />
        <text
          x="109"
          y="112"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="12.5"
          fontWeight="800"
        >
          fx
        </text>
      </m.g>

      {/* Plush Glossy M3 4-Point Agent Core with Friendly Pill Eyes */}
      <m.g
        className="domain-artwork-float"
        style={{
          x: physics.shiftX,
          y: physics.shiftY,
          rotate: physics.burstRotate,
          transformOrigin: "70px 49px",
        }}
      >
        <path
          d="M70 11C75.5 34.5 84.5 43.5 108 49C84.5 54.5 75.5 63.5 70 87C64.5 63.5 55.5 54.5 32 49C55.5 43.5 64.5 34.5 70 11Z"
          fill={`url(#${uid}-star)`}
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Mascot Pill Eyes Inside Agent Core */}
        <rect x="61.5" y="43.5" width="5" height="11" rx="2.5" fill="#111827" />
        <rect x="73.5" y="43.5" width="5" height="11" rx="2.5" fill="#111827" />

        {/* Soft Floating Orbital Sparks */}
        <circle cx="107" cy="24" r="6" fill="#A8C7FA" fillOpacity="0.92" />
        <circle cx="33" cy="27" r="4.5" fill="#FFFFFF" fillOpacity="0.85" />
      </m.g>
    </svg>
  );
}

/**
 * Web Performance & Edge Architecture: Glossy M3 Glass Window + Core Web Vitals Speed Gauge.
 */
function WebArtwork({
  uid,
  physics,
}: {
  uid: string;
  physics: PhysicsProps;
}) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="domain-artwork-svg h-full w-full"
    >
      <defs>
        <linearGradient id={`${uid}-win`} x1="16" y1="22" x2="124" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E8F0FE" />
        </linearGradient>
        <linearGradient id={`${uid}-gauge`} x1="54" y1="70" x2="118" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDD663" />
          <stop offset="100%" stopColor="#F9AB00" />
        </linearGradient>
        <linearGradient id={`${uid}-wave`} x1="28" y1="94" x2="112" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="100%" stopColor="#34A853" />
        </linearGradient>
      </defs>

      {/* Glossy M3 Browser Frame */}
      <rect
        x="14"
        y="22"
        width="112"
        height="88"
        rx="24"
        fill={`url(#${uid}-win)`}
        stroke="#FFFFFF"
        strokeOpacity="0.7"
        strokeWidth="2.5"
      />
      {/* Subtle Top Header Strip */}
      <path
        d="M14 46C14 32.7 24.7 22 38 22H102C115.3 22 126 32.7 126 46V48H14V46Z"
        fill="#D2E3FC"
        fillOpacity="0.55"
      />
      <circle cx="31" cy="36" r="4" fill="#EA4335" />
      <circle cx="43.5" cy="36" r="4" fill="#FBBC04" />
      <circle cx="56" cy="36" r="4" fill="#34A853" />
      <rect x="68" y="32" width="43" height="8" rx="4" fill="#4285F4" fillOpacity="0.25" />

      {/* Smooth Edge Streaming Wave */}
      <path
        d="M28 94C38 66 56 58 72 65C88 72 99 58 112 58"
        stroke={`url(#${uid}-wave)`}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="28" cy="94" r="5" fill="#4285F4" />
      <circle cx="112" cy="58" r="5" fill="#34A853" />

      {/* Pointer-Reactive Glossy Vitals Gauge Badge */}
      <m.g
        className="domain-artwork-float"
        style={{ x: physics.shiftX, y: physics.shiftY }}
      >
        <rect
          x="54"
          y="71"
          width="66"
          height="50"
          rx="20"
          fill={`url(#${uid}-gauge)`}
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="2.2"
        />
        <ellipse cx="78" cy="80" rx="15" ry="4" fill="#FFFFFF" fillOpacity="0.24" />

        {/* Gauge Track & High-Score Green Arc */}
        <path
          d="M68 104C68 94 76 86 87 86C98 86 106 94 106 104"
          stroke="#111827"
          strokeOpacity="0.18"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M68 104C68 94 76 86 87 86C94 86 100 89.2 103.2 94.2"
          stroke="#137333"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <m.path
          d="M87 104L98 92"
          stroke="#111827"
          strokeWidth="3.6"
          strokeLinecap="round"
          style={{
            rotate: physics.needleRotate,
            transformOrigin: "87px 104px",
          }}
        />
        <circle cx="87" cy="104" r="4.2" fill="#111827" />
      </m.g>
    </svg>
  );
}

/**
 * Cloud & Infrastructure: Plush Glossy M3 Cloud + Interconnected Kubernetes Pods.
 */
function CloudArtwork({
  uid,
  physics,
}: {
  uid: string;
  physics: PhysicsProps;
}) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="domain-artwork-svg h-full w-full"
    >
      <defs>
        <linearGradient id={`${uid}-cloud`} x1="26" y1="14" x2="114" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FCE8E6" />
        </linearGradient>
        <linearGradient id={`${uid}-p1`} x1="18" y1="94" x2="50" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#669DF6" />
          <stop offset="100%" stopColor="#1A73E8" />
        </linearGradient>
        <linearGradient id={`${uid}-p2`} x1="54" y1="94" x2="86" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDD663" />
          <stop offset="100%" stopColor="#F9AB00" />
        </linearGradient>
        <linearGradient id={`${uid}-p3`} x1="90" y1="94" x2="122" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#81C995" />
          <stop offset="100%" stopColor="#34A853" />
        </linearGradient>
      </defs>

      {/* Soft Mesh Connector Lines */}
      <path
        d="M70 72V90M70 84H34V96M70 84H106V96"
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* 3 Glossy Container Pods */}
      <m.g style={{ x: physics.counterX }}>
        <rect x="18" y="96" width="32" height="26" rx="11" fill={`url(#${uid}-p1)`} stroke="#FFFFFF" strokeOpacity="0.38" strokeWidth="1.8" />
        <circle cx="28.5" cy="109" r="3" fill="#FFFFFF" />
        <rect x="35" y="107" width="9" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.9" />

        <rect x="54" y="96" width="32" height="26" rx="11" fill={`url(#${uid}-p2)`} stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.8" />
        <circle cx="64.5" cy="109" r="3" fill="#111827" />
        <rect x="71" y="107" width="9" height="4" rx="2" fill="#111827" fillOpacity="0.85" />

        <rect x="90" y="96" width="32" height="26" rx="11" fill={`url(#${uid}-p3)`} stroke="#FFFFFF" strokeOpacity="0.38" strokeWidth="1.8" />
        <circle cx="100.5" cy="109" r="3" fill="#FFFFFF" />
        <rect x="107" y="107" width="9" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.9" />
      </m.g>

      {/* Plush Glossy M3 Cloud */}
      <m.g
        className="domain-artwork-float"
        style={{ x: physics.shiftX, y: physics.shiftY }}
      >
        <path
          d="M36 74H104C116.15 74 126 64.15 126 52C126 40.9 117.8 31.7 107.1 30.2C102.5 19.5 91.8 12 79.4 12C64.9 12 52.7 22.3 49.8 35.9C47.3 34.7 44.6 34 41.7 34C31.9 34 24 41.9 24 51.7C24 64 24.5 74 36 74Z"
          fill={`url(#${uid}-cloud)`}
          stroke="#FFFFFF"
          strokeOpacity="0.7"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Mascot Pill Eyes on Cloud */}
        <rect x="57" y="39" width="5.5" height="11" rx="2.75" fill="#C5221F" />
        <rect x="72" y="39" width="5.5" height="11" rx="2.75" fill="#C5221F" />
        {/* Tiny 4-Color Dots */}
        <circle cx="56" cy="60" r="2.6" fill="#4285F4" />
        <circle cx="65" cy="60" r="2.6" fill="#EA4335" />
        <circle cx="74" cy="60" r="2.6" fill="#FBBC04" />
        <circle cx="83" cy="60" r="2.6" fill="#34A853" />
      </m.g>
    </svg>
  );
}

/**
 * Android & Design Craft: Adaptive Glossy M3 Phone-to-Tablet Compose Cards (High-Contrast on Yellow).
 */
function AndroidArtwork({
  uid,
  tone,
  physics,
}: {
  uid: string;
  tone: DomainArtworkTone;
  physics: PhysicsProps;
}) {
  const isOnYellow = tone === "on-yellow";

  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="domain-artwork-svg h-full w-full"
    >
      <defs>
        <linearGradient id={`${uid}-back`} x1="20" y1="22" x2="88" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isOnYellow ? "#2B3240" : "#669DF6"} />
          <stop offset="100%" stopColor={isOnYellow ? "#111827" : "#1765CC"} />
        </linearGradient>
        <linearGradient id={`${uid}-front`} x1="52" y1="16" x2="120" y2="124" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F1F5F9" />
        </linearGradient>
        <linearGradient id={`${uid}-chip`} x1="64" y1="28" x2="108" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34A853" />
          <stop offset="100%" stopColor="#137333" />
        </linearGradient>
      </defs>

      {/* Back Adaptive Frame */}
      <m.g style={{ x: physics.counterX }}>
        <rect
          x="19"
          y="23"
          width="68"
          height="98"
          rx="22"
          fill={`url(#${uid}-back)`}
          stroke={isOnYellow ? "#111827" : "#FFFFFF"}
          strokeOpacity={isOnYellow ? "0.28" : "0.4"}
          strokeWidth="2.2"
        />
        <rect x="31" y="38" width="38" height="14" rx="7" fill="#FFFFFF" fillOpacity="0.22" />
        <rect x="31" y="60" width="22" height="22" rx="8" fill="#FFFFFF" fillOpacity="0.18" />
      </m.g>

      {/* Front Interactive Compose Card */}
      <m.g
        className="domain-artwork-float"
        style={{ x: physics.shiftX, y: physics.shiftY }}
      >
        <rect
          x="52"
          y="16"
          width="68"
          height="108"
          rx="24"
          fill={`url(#${uid}-front)`}
          stroke={isOnYellow ? "#111827" : "#FFFFFF"}
          strokeOpacity={isOnYellow ? "0.22" : "0.7"}
          strokeWidth="2.2"
        />

        {/* Android Mascot Pill Header */}
        <rect x="64" y="28" width="44" height="24" rx="11" fill={`url(#${uid}-chip)`} />
        <rect x="75" y="36" width="4" height="8" rx="2" fill="#FFFFFF" />
        <rect x="83" y="36" width="4" height="8" rx="2" fill="#FFFFFF" />
        <circle cx="98" cy="40" r="3" fill="#A8DAB5" />

        {/* Interactive Toggle Pill */}
        <rect x="64" y="60" width="44" height="22" rx="11" fill="#151513" />
        <circle cx="96" cy="71" r="7" fill="#FBBC04" />

        {/* 2-Column M3 Tile Grid */}
        <rect x="64" y="90" width="20" height="22" rx="8" fill="#EA4335" />
        <rect x="88" y="90" width="20" height="22" rx="8" fill="#4285F4" />
      </m.g>
    </svg>
  );
}

/**
 * DevFest Campus Warmup: Glossy M3 Stage Arch + 4-Color Google Bracket Ribbons.
 */
function DevFestArtwork({
  uid,
  physics,
}: {
  uid: string;
  physics: PhysicsProps;
}) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="domain-artwork-svg h-full w-full"
    >
      <defs>
        <linearGradient id={`${uid}-arch`} x1="32" y1="28" x2="108" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EDE9DF" />
        </linearGradient>
      </defs>

      <m.g
        className="domain-artwork-float"
        style={{
          x: physics.shiftX,
          y: physics.shiftY,
          rotate: physics.burstRotate,
          transformOrigin: "70px 70px",
        }}
      >
        <rect x="16" y="22" width="22" height="22" rx="8" transform="rotate(18 27 33)" fill="#EA4335" />
        <circle cx="114" cy="30" r="11" fill="#FBBC04" />
        <rect x="104" y="88" width="22" height="22" rx="11" fill="#34A853" />
        <rect x="14" y="88" width="26" height="14" rx="7" fill="#669DF6" />
      </m.g>

      <path
        d="M32 118V66C32 45 49 28 70 28C91 28 108 45 108 66V118C108 121 105.5 123 102.5 123H37.5C34.5 123 32 121 32 118Z"
        fill={`url(#${uid}-arch)`}
        stroke="#151513"
        strokeOpacity="0.12"
        strokeWidth="2.2"
      />

      {/* Crisp 4-Color GDG < > Mark */}
      <path d="M61 62L46 75" stroke="#EA4335" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M46 75L61 88" stroke="#4285F4" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M79 62L94 75" stroke="#34A853" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M94 75L79 88" stroke="#FBBC04" strokeWidth="6.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Glossy Material 3 Expressive SVG Event & Domain Illustrations.
 * Shares the exact soft-gradient, glossy-arc, pill-eye visual craft of MascotBot
 * with pointer-reactive spring micro-physics.
 */
export function DomainArtwork({
  domain,
  size = "md",
  tone = "auto",
  interactive = false,
  className = "",
}: DomainArtworkProps) {
  const reactId = useId();
  const uid = `gdg-art-${reactId.replace(/:/g, "")}`;
  const prefersReducedMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 260, damping: 22 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 22 });

  const shiftX = useTransform(springX, [-1, 1], [-4, 4]);
  const shiftY = useTransform(springY, [-1, 1], [-3.5, 3.5]);
  const counterX = useTransform(springX, [-1, 1], [2.5, -2.5]);
  const needleRotate = useTransform(springX, [-1, 1], [-16, 18]);
  const burstRotate = useTransform(springX, [-1, 1], [-5, 5]);

  const physics: PhysicsProps = {
    shiftX,
    shiftY,
    counterX,
    needleRotate,
    burstRotate,
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!interactive || prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(Math.max(-1, Math.min(1, nx)));
    rawY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-flex shrink-0 items-center justify-center select-none ${
        SIZE_CLASSES[size]
      } ${interactive ? "domain-artwork-interactive" : ""} ${className}`.trim()}
    >
      {domain === "linux" && <LinuxArtwork uid={uid} physics={physics} />}
      {domain === "cloud" && <CloudArtwork uid={uid} physics={physics} />}
      {domain === "ai" && <AiArtwork uid={uid} physics={physics} />}
      {domain === "web" && <WebArtwork uid={uid} physics={physics} />}
      {domain === "android" && (
        <AndroidArtwork uid={uid} tone={tone} physics={physics} />
      )}
      {domain === "devfest" && <DevFestArtwork uid={uid} physics={physics} />}
    </div>
  );
}
