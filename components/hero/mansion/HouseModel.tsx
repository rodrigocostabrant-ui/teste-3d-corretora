import { ProceduralMansion } from "./ProceduralMansion";

/**
 * Set this to a path under /public (e.g. "/models/mansion.glb") once a real
 * scan exists, and swap the return below to <GLBMansion path={GLB_MODEL_PATH} />.
 * Everything else in the scene (rooms, camera, lighting) is decoupled from
 * this choice and needs no changes.
 */
const GLB_MODEL_PATH: string | null = null;

export function HouseModel() {
  void GLB_MODEL_PATH;
  return <ProceduralMansion />;
}
