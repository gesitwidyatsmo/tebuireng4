"use client";

import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SmoothScrollContextValue {
  stop: () => void;
  start: () => void;
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { immediate?: boolean; offset?: number },
  ) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  stop: () => {},
  start: () => {},
  scrollTo: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const previousPathRef = useRef<string>(pathname);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const initLenis = () => {
      if (mediaQuery.matches || lenisRef.current) return;

      const lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        syncTouch: false,
        allowNestedScroll: true,
        anchors: {
          offset: -80,
        },
        stopInertiaOnNavigate: true,
      });

      lenisRef.current = lenis;

      const onLenisScroll = () => {
        ScrollTrigger.update();
      };
      lenis.on("scroll", onLenisScroll);

      const updateRaf = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(updateRaf);
      gsap.ticker.lagSmoothing(0);

      // Kalibrasi ulang ScrollTrigger setelah Lenis terpasang, font siap, dan tinggi dokumen berubah (gambar/accordion)
      const refreshTriggers = () => {
        ScrollTrigger.refresh();
      };

      const initialFrame = window.requestAnimationFrame(refreshTriggers);
      void document.fonts?.ready?.then(refreshTriggers);
      window.addEventListener("load", refreshTriggers, { once: true });

      let lastHeight = document.body.scrollHeight;
      let resizeTimer: number | undefined;
      const resizeObserver = new ResizeObserver(() => {
        const nextHeight = document.body.scrollHeight;
        if (nextHeight === lastHeight) return;
        lastHeight = nextHeight;
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(refreshTriggers, 120);
      });
      resizeObserver.observe(document.body);

      return () => {
        window.cancelAnimationFrame(initialFrame);
        window.clearTimeout(resizeTimer);
        window.removeEventListener("load", refreshTriggers);
        resizeObserver.disconnect();
        gsap.ticker.remove(updateRaf);
        lenis.off("scroll", onLenisScroll);
        lenis.destroy();
        lenisRef.current = null;
      };
    };

    let cleanupLenis = initLenis();

    const handleMotionPreferenceChange = () => {
      if (mediaQuery.matches) {
        cleanupLenis?.();
        cleanupLenis = undefined;
      } else if (!cleanupLenis) {
        cleanupLenis = initLenis();
      }
      ScrollTrigger.refresh();
    };

    mediaQuery.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMotionPreferenceChange);
      cleanupLenis?.();
    };
  }, []);

  useEffect(() => {
    if (previousPathRef.current === pathname) return;
    previousPathRef.current = pathname;

    if (!window.location.hash) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }

    const frame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options?: { immediate?: boolean; offset?: number },
    ) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset: options?.offset ?? -80,
          immediate: options?.immediate ?? false,
        });
      } else if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "auto" });
      } else if (typeof target === "string") {
        const el = document.querySelector(target);
        el?.scrollIntoView({ behavior: "auto" });
      } else {
        target.scrollIntoView({ behavior: "auto" });
      }
    },
    [],
  );

  const contextValue = useMemo(
    () => ({ stop, start, scrollTo }),
    [stop, start, scrollTo],
  );

  return (
    <SmoothScrollContext.Provider value={contextValue}>
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LazyMotion>
    </SmoothScrollContext.Provider>
  );
}
