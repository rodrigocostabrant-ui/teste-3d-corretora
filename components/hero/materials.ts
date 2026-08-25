/** Shared material presets for the procedural mansion, kept flat and cheap. */
export const MATERIALS = {
  concreteLight: { color: "#dcd7cc", roughness: 0.8, metalness: 0.04 },
  concreteMid: { color: "#bfb9ac", roughness: 0.85, metalness: 0.03 },
  concreteDark: { color: "#8c8578", roughness: 0.9, metalness: 0.02 },
  floorPolished: { color: "#e9e4d8", roughness: 0.22, metalness: 0.08 },
  wood: { color: "#8a5a34", roughness: 0.55, metalness: 0 },
  woodDark: { color: "#4d3320", roughness: 0.6, metalness: 0 },
  glass: {
    color: "#eaf4f5",
    transparent: true,
    opacity: 0.28,
    roughness: 0.05,
    metalness: 0.1,
  },
  water: {
    color: "#1f6e78",
    roughness: 0.06,
    metalness: 0.1,
    transparent: true,
    opacity: 0.92,
  },
  grass: { color: "#c9cfbd", roughness: 1, metalness: 0 },
  hedge: { color: "#8f9b7e", roughness: 0.95, metalness: 0 },
  fabricLight: { color: "#d6cfc0", roughness: 0.95, metalness: 0 },
  fabricDark: { color: "#3f3a34", roughness: 0.9, metalness: 0 },
  metalDark: { color: "#232323", roughness: 0.35, metalness: 0.75 },
  stone: { color: "#cfc9bc", roughness: 0.7, metalness: 0.02 },
} as const;
