"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

interface SmoothScrollProps {
  children: ReactNode;
}

/**
 * Desktop-only smooth inertia scrolling powered by Lenis.
 * Strictly disabled on touch/mobile (< 1024px) and whenever prefers-reduced-motion is enabled.
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    let rafId = 0;

    const teardown = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };

    const syncLenis = () => {
      const shouldEnable = !reducedMotionQuery.matches && desktopQuery.matches;

      if (!shouldEnable) {
        teardown();
        return;
      }

      if (lenisRef.current) return;

      const lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    syncLenis();

    reducedMotionQuery.addEventListener("change", syncLenis);
    desktopQuery.addEventListener("change", syncLenis);

    return () => {
      reducedMotionQuery.removeEventListener("change", syncLenis);
      desktopQuery.removeEventListener("change", syncLenis);
      teardown();
    };
  }, []);

  // Keep Lenis scroll position synced with client-side route resets
  useEffect(() => {
    if (lenisRef.current && !window.location.hash) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  return <>{children}</>;
}
