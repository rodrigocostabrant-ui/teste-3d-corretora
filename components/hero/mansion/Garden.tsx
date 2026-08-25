import { MATERIALS } from "../materials";

const HEDGES: Array<[number, number, number]> = [
  [-15.5, 0, -3],
  [-15.5, 0, 0],
  [-15.5, 0, 3],
  [8, 0, 9.5],
  [-2, 0, 10],
];

const TREES: Array<[number, number, number]> = [
  [-16.5, 0, 5],
  [12, 0, 8.5],
];

export function Garden() {
  return (
    <group>
      {HEDGES.map(([x, y, z], i) => (
        <mesh key={i} position={[x, y + 0.35, z]} castShadow receiveShadow>
          <boxGeometry args={[0.9, 0.7, 1.6]} />
          <meshStandardMaterial {...MATERIALS.hedge} />
        </mesh>
      ))}

      {TREES.map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh position={[0, 1.1, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.13, 2.2, 8]} />
            <meshStandardMaterial {...MATERIALS.woodDark} />
          </mesh>
          <mesh position={[0, 2.5, 0]} castShadow>
            <sphereGeometry args={[1.1, 10, 8]} />
            <meshStandardMaterial {...MATERIALS.hedge} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
