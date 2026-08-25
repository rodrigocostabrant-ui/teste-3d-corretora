import * as THREE from "three";
import { ROOMS, ROOM_ORDER } from "./rooms";
import { clamp } from "@/lib/easing";

const scratchA = new THREE.Vector3();
const scratchB = new THREE.Vector3();

export interface RoomBlendResult {
  fov: number;
  warmth: number;
  intensity: number;
}

/**
 * Maps normalized horizontal pointer position (0..1) to a continuous blend
 * between the two nearest rooms in ROOM_ORDER, writing the interpolated
 * camera position/target into the provided vectors to avoid allocations.
 */
export function computeRoomBlend(
  x: number,
  outPosition: THREE.Vector3,
  outTarget: THREE.Vector3
): RoomBlendResult {
  const n = ROOM_ORDER.length;
  const progress = clamp(x, 0, 1) * (n - 1);
  const i0 = Math.floor(progress);
  const i1 = Math.min(i0 + 1, n - 1);
  const t = progress - i0;

  const roomA = ROOMS[ROOM_ORDER[i0]];
  const roomB = ROOMS[ROOM_ORDER[i1]];

  outPosition.set(...roomA.position);
  scratchA.set(...roomB.position);
  outPosition.lerp(scratchA, t);

  outTarget.set(...roomA.target);
  scratchB.set(...roomB.target);
  outTarget.lerp(scratchB, t);

  return {
    fov: roomA.fov + (roomB.fov - roomA.fov) * t,
    warmth: roomA.warmth + (roomB.warmth - roomA.warmth) * t,
    intensity: roomA.intensity + (roomB.intensity - roomA.intensity) * t,
  };
}
