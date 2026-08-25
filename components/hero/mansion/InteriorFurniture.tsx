import * as THREE from "three";
import { MATERIALS } from "../materials";

function LivingRoom() {
  return (
    <group position={[-11.5, 0, -5.5]}>
      <mesh position={[0, 0.005, 0]} receiveShadow>
        <boxGeometry args={[4.2, 0.01, 3]} />
        <meshStandardMaterial {...MATERIALS.fabricDark} />
      </mesh>
      {/* Sofa */}
      <mesh position={[0, 0.28, 0.6]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.5, 1]} />
        <meshStandardMaterial {...MATERIALS.fabricLight} />
      </mesh>
      <mesh position={[0, 0.68, 1.05]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.5, 0.25]} />
        <meshStandardMaterial {...MATERIALS.fabricLight} />
      </mesh>
      {/* Coffee table */}
      <mesh position={[0, 0.22, -0.9]} castShadow receiveShadow>
        <cylinderGeometry args={[0.55, 0.5, 0.32, 24]} />
        <meshStandardMaterial {...MATERIALS.woodDark} />
      </mesh>
      {/* Floor lamp */}
      <mesh position={[1.9, 0.75, -0.3]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 1.5, 8]} />
        <meshStandardMaterial {...MATERIALS.metalDark} />
      </mesh>
      <mesh position={[1.9, 1.55, -0.3]} castShadow>
        <coneGeometry args={[0.22, 0.28, 16, 1, true]} />
        <meshStandardMaterial {...MATERIALS.fabricLight} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Kitchen() {
  return (
    <group position={[-3, 0, -5]}>
      {/* Island */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.9, 1.2]} />
        <meshStandardMaterial {...MATERIALS.concreteMid} />
      </mesh>
      <mesh position={[0, 0.92, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.3, 0.05, 1.3]} />
        <meshStandardMaterial {...MATERIALS.stone} />
      </mesh>
      {/* Back counter + upper cabinet suggestion */}
      <mesh position={[0, 0.4, -2.5]} castShadow receiveShadow>
        <boxGeometry args={[5, 0.8, 0.6]} />
        <meshStandardMaterial {...MATERIALS.wood} />
      </mesh>
      <mesh position={[0, 2.4, -2.7]} castShadow receiveShadow>
        <boxGeometry args={[5, 0.7, 0.35]} />
        <meshStandardMaterial {...MATERIALS.woodDark} />
      </mesh>
      {/* Pendant lights */}
      {[-0.9, 0, 0.9].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, 3.3, 0]} castShadow>
            <cylinderGeometry args={[0.01, 0.01, 1.4, 6]} />
            <meshStandardMaterial {...MATERIALS.metalDark} />
          </mesh>
          <mesh position={[0, 2.6, 0]} castShadow>
            <sphereGeometry args={[0.13, 16, 16]} />
            <meshStandardMaterial
              {...MATERIALS.metalDark}
              emissive="#ffcf95"
              emissiveIntensity={0.6}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Office() {
  return (
    <group position={[3.5, 0, -5]}>
      {/* Desk */}
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.06, 0.9]} />
        <meshStandardMaterial {...MATERIALS.woodDark} />
      </mesh>
      <mesh position={[-0.9, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.06, 0.4, 0.85]} />
        <meshStandardMaterial {...MATERIALS.metalDark} />
      </mesh>
      <mesh position={[0.9, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.06, 0.4, 0.85]} />
        <meshStandardMaterial {...MATERIALS.metalDark} />
      </mesh>
      {/* Chair */}
      <mesh position={[0, 0.24, 0.8]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 0.06, 0.5]} />
        <meshStandardMaterial {...MATERIALS.fabricDark} />
      </mesh>
      <mesh position={[0, 0.55, 1.03]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 0.6, 0.06]} />
        <meshStandardMaterial {...MATERIALS.fabricDark} />
      </mesh>
      {/* Bookshelf */}
      <mesh position={[-2, 1.1, -2.6]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 2.2, 0.3]} />
        <meshStandardMaterial {...MATERIALS.wood} />
      </mesh>
    </group>
  );
}

function Suite() {
  return (
    <group position={[11.5, 0, -5.5]}>
      {/* Bed */}
      <mesh position={[0, 0.25, 0.3]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.4, 2.4]} />
        <meshStandardMaterial {...MATERIALS.fabricLight} />
      </mesh>
      <mesh position={[0, 0.5, -0.5]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.15, 1]} />
        <meshStandardMaterial {...MATERIALS.fabricDark} />
      </mesh>
      {/* Headboard */}
      <mesh position={[0, 0.9, -1.55]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 1.4, 0.15]} />
        <meshStandardMaterial {...MATERIALS.woodDark} />
      </mesh>
      {/* Nightstands */}
      {[-1.4, 1.4].map((x) => (
        <mesh key={x} position={[x, 0.28, -0.9]} castShadow receiveShadow>
          <boxGeometry args={[0.5, 0.56, 0.5]} />
          <meshStandardMaterial {...MATERIALS.wood} />
        </mesh>
      ))}
    </group>
  );
}

export function InteriorFurniture() {
  return (
    <group>
      <LivingRoom />
      <Kitchen />
      <Office />
      <Suite />
    </group>
  );
}
