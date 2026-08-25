import { MATERIALS } from "../materials";

export function Ground() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[140, 140]} />
        <meshStandardMaterial {...MATERIALS.grass} />
      </mesh>

      {/* Raised terrace slab beneath and in front of the house */}
      <mesh position={[0, -0.05, -1]} receiveShadow>
        <boxGeometry args={[30, 0.3, 22]} />
        <meshStandardMaterial {...MATERIALS.concreteMid} />
      </mesh>

      {/* Polished interior floor */}
      <mesh position={[0, 0.02, -4.5]} receiveShadow>
        <boxGeometry args={[26, 0.1, 7]} />
        <meshStandardMaterial {...MATERIALS.floorPolished} />
      </mesh>
    </group>
  );
}
