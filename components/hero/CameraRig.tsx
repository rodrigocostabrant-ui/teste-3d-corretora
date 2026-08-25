"use client";

/**
 * React Compiler's immutability rule flags mutating the `camera` object from
 * useThree() inside useFrame — but that per-frame mutation is R3F's
 * documented, sanctioned pattern for driving Three.js objects imperatively
 * outside React's render cycle (see https://r3f.docs.pmnd.rs/api/hooks#useframe).
 */
/* eslint-disable react-hooks/immutability */

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";
import type { RefObject } from "react";
import type { PointerState } from "@/hooks/usePointerRef";
import { computeRoomBlend } from "./roomBlend";
import { INTRO_SHOT } from "./rooms";
import { clamp, dampFactor, easeOutCubic, lerp } from "@/lib/easing";

const INTRO_DURATION = 1.1;
const CAMERA_DAMP = 2.6;
const TARGET_DAMP = 3.2;
const MAX_PARALLAX_Y = 0.35;
const SCROLL_DOLLY_STRENGTH = 0.32;

interface CameraRigProps {
  pointerRef: RefObject<PointerState>;
  scrollProgress: MotionValue<number>;
  prefersReducedMotion: boolean;
}

export function CameraRig({
  pointerRef,
  scrollProgress,
  prefersReducedMotion,
}: CameraRigProps) {
  const { camera } = useThree();

  const smoothedPosition = useRef(new THREE.Vector3(...INTRO_SHOT.position));
  const smoothedTarget = useRef(new THREE.Vector3(...INTRO_SHOT.target));
  const desiredPosition = useRef(new THREE.Vector3());
  const desiredTarget = useRef(new THREE.Vector3());

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();
    const introT = prefersReducedMotion ? 1 : clamp(elapsed / INTRO_DURATION, 0, 1);
    const easedIntroT = easeOutCubic(introT);

    const pointerX = prefersReducedMotion ? 0 : pointerRef.current.x;
    const pointerY = prefersReducedMotion ? 0.5 : pointerRef.current.y;
    const scroll = prefersReducedMotion ? 0 : scrollProgress.get();

    const blend = computeRoomBlend(pointerX, desiredPosition.current, desiredTarget.current);

    // Subtle vertical parallax from cursor height, and a light architectural dolly.
    const parallax = (pointerY - 0.5) * MAX_PARALLAX_Y;
    desiredPosition.current.y += parallax;

    // Scroll pushes the camera toward its target for a cinematic dolly-in.
    desiredPosition.current.lerp(desiredTarget.current, scroll * SCROLL_DOLLY_STRENGTH);

    const desiredFov = lerp(blend.fov, blend.fov - 4, scroll);

    if (introT < 1) {
      // Cinematic opening: ease from the wide establishing shot into the scene.
      smoothedPosition.current.lerpVectors(
        new THREE.Vector3(...INTRO_SHOT.position),
        desiredPosition.current,
        easedIntroT
      );
      smoothedTarget.current.lerpVectors(
        new THREE.Vector3(...INTRO_SHOT.target),
        desiredTarget.current,
        easedIntroT
      );
      camera.position.copy(smoothedPosition.current);
      camera.lookAt(smoothedTarget.current);

      if ("fov" in camera) {
        const cam = camera as THREE.PerspectiveCamera;
        cam.fov = lerp(INTRO_SHOT.fov, desiredFov, easedIntroT);
        cam.updateProjectionMatrix();
      }
    } else if (prefersReducedMotion) {
      // Static, well-composed shot with no continuous motion.
      camera.position.copy(desiredPosition.current);
      camera.lookAt(desiredTarget.current);
      if ("fov" in camera) {
        const cam = camera as THREE.PerspectiveCamera;
        cam.fov = desiredFov;
        cam.updateProjectionMatrix();
      }
    } else {
      const posFactor = dampFactor(CAMERA_DAMP, delta);
      const targetFactor = dampFactor(TARGET_DAMP, delta);
      smoothedPosition.current.lerp(desiredPosition.current, posFactor);
      smoothedTarget.current.lerp(desiredTarget.current, targetFactor);

      camera.position.copy(smoothedPosition.current);
      camera.lookAt(smoothedTarget.current);

      if ("fov" in camera) {
        const cam = camera as THREE.PerspectiveCamera;
        cam.fov = lerp(cam.fov, desiredFov, posFactor);
        cam.updateProjectionMatrix();
      }
    }
  });

  return null;
}
