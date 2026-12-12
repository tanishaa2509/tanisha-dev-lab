import { useLayoutEffect } from "react";
import { useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { MathUtils } from "three";
import { projects } from "../../data/projects";
import BasePlate from "./BasePlate";
import Module from "./Module";
import { getStyle } from "./moduleConfig";
import { FIT, ORBIT, TARGET, VIEW_DIR } from "./theme";

// Frames the whole bench for whatever aspect ratio the stage has (square desktop, 4:3 mobile)
function CameraRig() {
  const camera = useThree((s) => s.camera);
  const width = useThree((s) => s.size.width);
  const height = useThree((s) => s.size.height);
  const invalidate = useThree((s) => s.invalidate);

  useLayoutEffect(() => {
    const aspect = width / Math.max(height, 1);
    const tan = Math.tan(MathUtils.degToRad(camera.fov / 2));
    const dist = Math.max(FIT.halfH / tan, FIT.halfW / (tan * aspect));
    camera.position.copy(TARGET).addScaledVector(VIEW_DIR, dist);
    camera.lookAt(TARGET);
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, width, height, invalidate]);

  return null;
}

export default function InstrumentScene({
  selectedId,
  hoveredId,
  layersOn,
  activePartId,
  reduced,
  compact,
  onHover,
  onSelect,
  onPartActive,
}) {
  const isolated = selectedId !== null;

  return (
    <>
      <CameraRig />

      {/* Intensities are calibrated for cream blocks on the dark navy stage */}
      <ambientLight intensity={1.15} />
      <directionalLight position={[3, 6, 4]} intensity={1.85} />
      <directionalLight position={[-4, 2, 3]} intensity={0.45} />

      <BasePlate />

      {projects.map((project) => (
        <Module
          key={project.id}
          project={project}
          style={getStyle(project.id)}
          selected={selectedId === project.id}
          hovered={hoveredId === project.id && !isolated}
          isolated={isolated}
          layersOn={layersOn}
          activePartId={activePartId}
          reduced={reduced}
          onHover={onHover}
          onSelect={onSelect}
          onPartActive={onPartActive}
        />
      ))}

      {/* Not mounted on compact/touch: OrbitControls sets touch-action:none,
          which would trap the page scroll. Zoom and pan stay off everywhere. */}
      {!compact && (
        <OrbitControls
          makeDefault
          target={[TARGET.x, TARGET.y, TARGET.z]}
          enableZoom={false}
          enablePan={false}
          enableDamping={!reduced}
          dampingFactor={0.08}
          rotateSpeed={0.6}
          minPolarAngle={ORBIT.minPolar}
          maxPolarAngle={ORBIT.maxPolar}
          minAzimuthAngle={ORBIT.minAzimuth}
          maxAzimuthAngle={ORBIT.maxAzimuth}
        />
      )}
    </>
  );
}
