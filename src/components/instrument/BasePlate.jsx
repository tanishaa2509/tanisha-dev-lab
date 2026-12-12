import { useLayoutEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import { Matrix4, Quaternion, Vector3 } from "three";
import { BOX, MAT } from "./assets";
import { COLORS, PLATE } from "./theme";

const TICKS = 33; // x = -3.2 … 3.2, every 0.2. One instanced draw call.

export default function BasePlate() {
  const ticks = useRef(null);
  const invalidate = useThree((s) => s.invalidate);

  useLayoutEffect(() => {
    const mesh = ticks.current;
    if (!mesh) return;
    const m = new Matrix4();
    const q = new Quaternion();
    const p = new Vector3();
    const s = new Vector3();
    const front = PLATE.d / 2;

    for (let i = 0; i < TICKS; i++) {
      const k = i - (TICKS - 1) / 2; // -16 … 16
      const len = k % 5 === 0 ? 0.13 : 0.07; // longer tick every 1.0 unit
      p.set(k * 0.2, PLATE.h + 0.005, front - 0.015 - len / 2);
      s.set(0.02, 0.012, len);
      m.compose(p, q, s);
      mesh.setMatrixAt(i, m);
    }
    mesh.instanceMatrix.needsUpdate = true;
    invalidate();
  }, [invalidate]);

  return (
    <group>
      {/* Deep Navy slab */}
      <mesh
        geometry={BOX}
        material={MAT.plate}
        position={[0, PLATE.h / 2, 0]}
        scale={[PLATE.w, PLATE.h, PLATE.d]}
      >
        <Edges color={COLORS.cream} />
      </mesh>

      {/* Recessed Deep Navy work surface */}
      <mesh
        geometry={BOX}
        material={MAT.navy}
        position={[0, PLATE.h + 0.01, 0]}
        scale={[PLATE.panelW, 0.02, PLATE.panelD]}
      >
        <Edges color={COLORS.cream} />
      </mesh>

      {/* Cream measurement ticks along the front edge */}
      <instancedMesh
        ref={ticks}
        args={[BOX, MAT.tick, TICKS]}
        frustumCulled={false}
      />
    </group>
  );
}
