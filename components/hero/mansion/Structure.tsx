import { useMemo } from "react";
import { MATERIALS } from "../materials";

const WALL_HEIGHT = 3.6;
const BUILDING_HALF_WIDTH = 13;
const BACK_Z = -8;
const FRONT_Z = -1;
const PIER_WIDTH = 0.25;

export function Structure() {
  const bays = useMemo(() => {
    const pierCount = 9;
    const piers: number[] = [];
    for (let i = 0; i < pierCount; i++) {
      piers.push(-BUILDING_HALF_WIDTH + (i * (BUILDING_HALF_WIDTH * 2)) / (pierCount - 1));
    }
    const panels = piers.slice(0, -1).map((x, i) => {
      const nextX = piers[i + 1];
      return { center: (x + nextX) / 2, width: nextX - x - PIER_WIDTH };
    });
    return { piers, panels };
  }, []);

  return (
    <group>
      {/* Back wall */}
      <mesh position={[0, WALL_HEIGHT / 2, BACK_Z - 0.15]} castShadow receiveShadow>
        <boxGeometry args={[BUILDING_HALF_WIDTH * 2 + 0.3, WALL_HEIGHT, 0.3]} />
        <meshStandardMaterial {...MATERIALS.concreteLight} />
      </mesh>

      {/* West + east solid end walls */}
      <mesh
        position={[-BUILDING_HALF_WIDTH - 0.15, WALL_HEIGHT / 2, (BACK_Z + FRONT_Z) / 2]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.3, WALL_HEIGHT, FRONT_Z - BACK_Z]} />
        <meshStandardMaterial {...MATERIALS.concreteDark} />
      </mesh>
      <mesh
        position={[BUILDING_HALF_WIDTH + 0.15, WALL_HEIGHT / 2, (BACK_Z + FRONT_Z) / 2]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.3, WALL_HEIGHT, FRONT_Z - BACK_Z]} />
        <meshStandardMaterial {...MATERIALS.concreteDark} />
      </mesh>

      {/* Front curtain wall: glass bays between structural concrete piers */}
      {bays.piers.map((x, i) => (
        <mesh key={`pier-${i}`} position={[x, WALL_HEIGHT / 2, FRONT_Z]} castShadow receiveShadow>
          <boxGeometry args={[PIER_WIDTH, WALL_HEIGHT, 0.3]} />
          <meshStandardMaterial {...MATERIALS.concreteMid} />
        </mesh>
      ))}
      {bays.panels.map((panel, i) => (
        <mesh key={`glass-${i}`} position={[panel.center, WALL_HEIGHT / 2, FRONT_Z]}>
          <boxGeometry args={[Math.max(panel.width, 0.1), WALL_HEIGHT - 0.15, 0.06]} />
          <meshPhysicalMaterial {...MATERIALS.glass} />
        </mesh>
      ))}

      {/* Cantilevered roof slab */}
      <mesh position={[0, WALL_HEIGHT + 0.18, -3.2]} castShadow receiveShadow>
        <boxGeometry args={[BUILDING_HALF_WIDTH * 2 + 3, 0.36, 10.2]} />
        <meshStandardMaterial {...MATERIALS.concreteDark} />
      </mesh>

      {/* Wood sunshade fins sheltering the suite wing */}
      {Array.from({ length: 6 }).map((_, i) => {
        const x = 7 + i * 1.05;
        return (
          <mesh key={`fin-${i}`} position={[x, WALL_HEIGHT / 2, FRONT_Z + 0.55]} castShadow>
            <boxGeometry args={[0.12, WALL_HEIGHT, 0.12]} />
            <meshStandardMaterial {...MATERIALS.wood} />
          </mesh>
        );
      })}

      {/* Low wood-clad garden wall accent near the entry */}
      <mesh position={[-BUILDING_HALF_WIDTH - 0.5, 0.6, 2]} castShadow receiveShadow>
        <boxGeometry args={[0.25, 1.2, 5]} />
        <meshStandardMaterial {...MATERIALS.woodDark} />
      </mesh>
    </group>
  );
}
