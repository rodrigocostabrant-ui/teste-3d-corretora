import { Ground } from "./Ground";
import { Structure } from "./Structure";
import { InteriorFurniture } from "./InteriorFurniture";
import { PoolArea } from "./PoolArea";
import { Garden } from "./Garden";

/**
 * Modular procedural stand-in for the mansion, built from primitive
 * geometry so it can render without any external assets. Swap this out
 * via HouseModel.tsx once a real GLB/GLTF scan is available.
 */
export function ProceduralMansion() {
  return (
    <group>
      <Ground />
      <Structure />
      <InteriorFurniture />
      <PoolArea />
      <Garden />
    </group>
  );
}
