"use client";

import { useEffect, useRef, useState } from "react";

export interface PointerState {
  /** Normalized 0..1 across viewport width */
  x: number;
  /** Normalized 0..1 across viewport height */
  y: number;
}

/**
 * Tracks pointer position in a ref (no re-renders per move) so the R3F
 * render loop can read it directly each frame. Works for mouse hover and
 * touch drag alike via the unified Pointer Events API.
 */
export function usePointerRef() {
  const pointerRef = useRef<PointerState>({ x: 0.5, y: 0.5 });
  const [hasInteracted, setHasInteracted] = useState(false);
  const interactedFlag = useRef(false);

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      pointerRef.current.x = e.clientX / window.innerWidth;
      pointerRef.current.y = e.clientY / window.innerHeight;

      if (!interactedFlag.current) {
        interactedFlag.current = true;
        setHasInteracted(true);
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return { pointerRef, hasInteracted };
}
