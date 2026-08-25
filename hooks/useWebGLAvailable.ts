"use client";

import { useSyncExternalStore } from "react";
import { isWebGLAvailable } from "@/lib/webgl";

function subscribe() {
  // Availability never changes after mount; no external event to listen to.
  return () => {};
}

function getServerSnapshot() {
  return false;
}

export function useWebGLAvailable(): boolean {
  return useSyncExternalStore(subscribe, isWebGLAvailable, getServerSnapshot);
}
