import { MATERIALS } from "../materials";

const POOL_CENTER: [number, number, number] = [4, 0, 6];
const POOL_SIZE: [number, number] = [7, 4];

export function PoolArea() {
  const [px, , pz] = POOL_CENTER;
  const [w, d] = POOL_SIZE;

  return (
    <group>
      {/* Stone coping border */}
      <mesh position={[px, 0.05, pz]} receiveShadow castShadow>
        <boxGeometry args={[w + 0.6, 0.12, d + 0.6]} />
        <meshStandardMaterial {...MATERIALS.stone} />
      </mesh>

      {/* Water */}
      <mesh position={[px, 0.02, pz]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[w, d]} />
        <meshPhysicalMaterial {...MATERIALS.water} />
      </mesh>
      <mesh position={[px, -0.35, pz]} receiveShadow>
        <boxGeometry args={[w, 0.7, d]} />
        <meshStandardMaterial {...MATERIALS.concreteDark} />
      </mesh>

      {/* Sun loungers */}
      {[-1.6, 1.6].map((offset) => (
        <group key={offset} position={[px + offset, 0, pz + d / 2 + 1.4]}>
          <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.7, 0.12, 1.9]} />
            <meshStandardMaterial {...MATERIALS.fabricLight} />
          </mesh>
          <mesh position={[0, 0.4, -0.75]} rotation={[0.5, 0, 0]} castShadow>
            <boxGeometry args={[0.7, 0.1, 0.5]} />
            <meshStandardMaterial {...MATERIALS.fabricLight} />
          </mesh>
        </group>
      ))}

      {/* Wood deck platform along the pool's near edge */}
      <mesh position={[px, -0.02, pz + d / 2 + 2.6]} receiveShadow>
        <boxGeometry args={[w + 1.5, 0.06, 2.4]} />
        <meshStandardMaterial {...MATERIALS.wood} />
      </mesh>
    </group>
  );
}
