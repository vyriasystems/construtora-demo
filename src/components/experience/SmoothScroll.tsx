"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

export function SmoothScroll({
  children,
  enabled,
}: {
  children: ReactNode;
  enabled: boolean;
}) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (!enabled) return;

    let instance: Lenis | null = null;
    let gsapCleanup: (() => void) | undefined;
    let cancelled = false;

    void (async () => {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      instance = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1,
        autoRaf: false,
      });

      instance.on("scroll", ScrollTrigger.update);

      const ticker = (time: number) => {
        instance?.raf(time * 1000);
      };
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
      setLenis(instance);

      gsapCleanup = () => {
        gsap.ticker.remove(ticker);
        gsap.ticker.lagSmoothing(500, 33);
      };
    })();

    return () => {
      cancelled = true;
      gsapCleanup?.();
      instance?.destroy();
      setLenis(null);
    };
  }, [enabled]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
