export type RoomKey =
  | "exterior"
  | "living"
  | "kitchen"
  | "office"
  | "suite"
  | "pool";

export interface RoomDefinition {
  key: RoomKey;
  label: string;
  /** Camera world position [x, y, z] */
  position: [number, number, number];
  /** Point the camera looks at [x, y, z] */
  target: [number, number, number];
  /** Field of view for this vantage point */
  fov: number;
  /** 0 = cool daylight, 1 = warm interior glow */
  warmth: number;
  /** Relative brightness of this vantage point's key light */
  intensity: number;
}

/**
 * Ordered left-to-right to match horizontal mouse position.
 * mouseX 0 -> exterior, mouseX 1 -> pool.
 */
export const ROOM_ORDER: RoomKey[] = [
  "exterior",
  "living",
  "kitchen",
  "office",
  "suite",
  "pool",
];

/**
 * World layout this file's numbers assume (see Mansion.tsx):
 * building footprint X -13..13, interior depth Z -8..-1 (glass line at z=-1),
 * terrace/pool apron Z -1..12. +Z faces the viewer/garden, -Z is the back wall.
 */
export const ROOMS: Record<RoomKey, RoomDefinition> = {
  exterior: {
    key: "exterior",
    label: "Fachada",
    position: [0, 3.2, 18],
    target: [0, 2.2, -1],
    fov: 32,
    warmth: 0.15,
    intensity: 1,
  },
  living: {
    key: "living",
    label: "Sala de estar",
    position: [-9.5, 1.7, -2],
    target: [-11.5, 1.5, -5.5],
    fov: 34,
    warmth: 0.45,
    intensity: 1.05,
  },
  kitchen: {
    key: "kitchen",
    label: "Cozinha",
    position: [-3, 1.75, -1.5],
    target: [-3, 1.4, -5],
    fov: 34,
    warmth: 0.55,
    intensity: 1.1,
  },
  office: {
    key: "office",
    label: "Escritório",
    position: [3.5, 1.75, -1.5],
    target: [3.5, 1.4, -5],
    fov: 34,
    warmth: 0.5,
    intensity: 1,
  },
  suite: {
    key: "suite",
    label: "Suíte principal",
    position: [10, 1.8, -2],
    target: [11.5, 1.5, -5.5],
    fov: 32,
    warmth: 0.6,
    intensity: 1,
  },
  pool: {
    key: "pool",
    label: "Área da piscina",
    position: [7, 1.6, 11],
    target: [3, 0.3, 4],
    fov: 38,
    warmth: 0.2,
    intensity: 1.05,
  },
};

/** Wide establishing shot used for the opening cinematic reveal. */
export const INTRO_SHOT = {
  position: [0, 10, 32] as [number, number, number],
  target: [0, 2, -3] as [number, number, number],
  fov: 42,
};
