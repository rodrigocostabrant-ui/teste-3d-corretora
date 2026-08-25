"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";
import { usePointerRef } from "@/hooks/usePointerRef";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useIsTouchDevice } from "@/hooks/useIsTouchDevice";
import { useWebGLAvailable } from "@/hooks/useWebGLAvailable";
import { HeroOverlay } from "./HeroOverlay";
import { HeroFallback } from "./HeroFallback";

const Scene3D = dynamic(() => import("./Scene3D").then((m) => m.Scene3D), {
  ssr: false,
});

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const webglReady = useWebGLAvailable();

  const { pointerRef, hasInteracted } = usePointerRef();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  return (
    <section ref={sectionRef} className="relative h-[170vh] bg-[#f4f1ea]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {webglReady ? (
          <>
            <Scene3D
              pointerRef={pointerRef}
              scrollProgress={scrollYProgress}
              prefersReducedMotion={prefersReducedMotion}
              isTouch={isTouch}
            />
            <HeroOverlay
              hasInteracted={hasInteracted}
              opacity={overlayOpacity}
              isTouch={isTouch}
            />
          </>
        ) : (
          <HeroFallback />
        )}
      </div>
    </section>
  );
}
