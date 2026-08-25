import { useGLTF } from "@react-three/drei";

interface GLBMansionProps {
  path: string;
}

/**
 * Ready-to-use loader for a future real GLB/GLTF mansion scan. Not wired up
 * by default — see HouseModel.tsx. Once a model exists under /public, set
 * GLB_MODEL_PATH there to switch from ProceduralMansion to this component
 * with no other changes required.
 */
export function GLBMansion({ path }: GLBMansionProps) {
  const { scene } = useGLTF(path);
  return <primitive object={scene} />;
}
