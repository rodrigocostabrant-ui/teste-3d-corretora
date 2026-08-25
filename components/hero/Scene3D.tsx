"use client";

import { Canvas } from "@react-three/fiber";
import type { RefObject } from "react";
import type { MotionValue } from "framer-motion";
import type { PointerState } from "@/hooks/usePointerRef";
import { CameraRig } from "./CameraRig";
import { LightingRig } from "./LightingRig";
import { HouseModel } from "./mansion/HouseModel";
import { INTRO_SHOT } from "./rooms";

interface Scene3DProps {
  pointerRef: RefObject<PointerState>;
  scrollProgress: MotionValue<number>;
  prefersReducedMotion: boolean;
  isTouch: boolean;
}

export function Scene3D({
  pointerRef,
  scrollProgress,
  prefersReducedMotion,
  isTouch,
}: Scene3DProps) {
  return (
    <Canvas
      className="!absolute inset-0"
      shadows={isTouch ? false : "soft"}
      dpr={isTouch ? [1, 1.5] : [1, 2]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{
        position: INTRO_SHOT.position,
        fov: INTRO_SHOT.fov,
        near: 0.1,
        far: 120,
      }}
      frameloop={prefersReducedMotion ? "demand" : "always"}
    >
      <color attach="background" args={["#f4f1ea"]} />
      <fog attach="fog" args={["#f4f1ea", 30, 75]} />

      <CameraRig
        pointerRef={pointerRef}
        scrollProgress={scrollProgress}
        prefersReducedMotion={prefersReducedMotion}
      />
      <LightingRig
        pointerRef={pointerRef}
        prefersReducedMotion={prefersReducedMotion}
        shadowMapSize={isTouch ? 1024 : 2048}
      />
      <HouseModel />
    </Canvas>
  );
}
