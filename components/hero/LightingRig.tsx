"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { RefObject } from "react";
import type { PointerState } from "@/hooks/usePointerRef";
import { computeRoomBlend } from "./roomBlend";
import { clamp, easeOutCubic, lerp } from "@/lib/easing";

const INTRO_DURATION = 1.1;
const SUN_COLOR_COOL = new THREE.Color("#eaf1f8");
const SUN_COLOR_WARM = new THREE.Color("#ffd9a8");
const FILL_COLOR = new THREE.Color("#fbf7f0");

interface LightingRigProps {
  pointerRef: RefObject<PointerState>;
  prefersReducedMotion: boolean;
  shadowMapSize?: number;
}

/**
 * Drives sun + interior warm-light intensity from the same room blend the
 * camera uses, so lighting mood tracks whichever space is in frame.
 */
export function LightingRig({
  pointerRef,
  prefersReducedMotion,
  shadowMapSize = 2048,
}: LightingRigProps) {
  const sunRef = useRef<THREE.DirectionalLight>(null);
  const fillRef = useRef<THREE.HemisphereLight>(null);
  const interiorGlowRef = useRef<THREE.PointLight>(null);
  const scratchPos = useRef(new THREE.Vector3());
  const scratchTarget = useRef(new THREE.Vector3());

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    const revealT = easeOutCubic(
      prefersReducedMotion ? 1 : clamp(elapsed / INTRO_DURATION, 0, 1)
    );

    const pointerX = prefersReducedMotion ? 0 : pointerRef.current.x;
    const blend = computeRoomBlend(pointerX, scratchPos.current, scratchTarget.current);

    if (sunRef.current) {
      sunRef.current.intensity = lerp(0, 2.4 * blend.intensity, revealT);
      sunRef.current.color.copy(SUN_COLOR_COOL).lerp(SUN_COLOR_WARM, blend.warmth * 0.6);
    }

    if (fillRef.current) {
      fillRef.current.intensity = lerp(0, 0.9, revealT);
    }

    if (interiorGlowRef.current) {
      interiorGlowRef.current.position.set(
        scratchTarget.current.x,
        scratchTarget.current.y + 2.2,
        scratchTarget.current.z
      );
      interiorGlowRef.current.intensity = lerp(
        0,
        blend.warmth * 6 * blend.intensity,
        revealT
      );
    }
  });

  return (
    <>
      <hemisphereLight
        ref={fillRef}
        args={[FILL_COLOR.getHex(), "#3a3630", 0]}
      />
      <directionalLight
        ref={sunRef}
        position={[14, 18, 10]}
        intensity={0}
        castShadow
        shadow-mapSize={[shadowMapSize, shadowMapSize]}
        shadow-camera-near={1}
        shadow-camera-far={60}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-bias={-0.0003}
      />
      <pointLight
        ref={interiorGlowRef}
        color="#ffc98a"
        intensity={0}
        distance={9}
        decay={2}
      />
    </>
  );
}
