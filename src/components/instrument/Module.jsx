import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import { MathUtils } from "three";
import { BOX, CYL, MAT } from "./assets";
import { getStructure, partDims } from "./moduleConfig";
import { COLORS, ISOLATED_X, PEEK, PLATE_TOP } from "./theme";

const BASE = 0.01; // parts rest on top of the pad
const EPS = 0.0015;

// Critically-damped approach, or an instant snap when motion is reduced
function step(current, target, lambda, dt, snap) {
  if (snap) return target;
  const next = MathUtils.damp(current, target, lambda, dt);
  return Math.abs(next - target) < EPS ? target : next;
}

export default function Module({
  project,
  style,
  selected, // this module is the isolated one
  hovered, // pointer / focus is over this module (bench view only)
  isolated, // some module is isolated
  layersOn,
  activePartId,
  reduced,
  onHover,
  onSelect,
  onPartActive,
}) {
  const invalidate = useThree((s) => s.invalidate);
  const group = useRef(null);
  const partRefs = useRef([]);
  const marker = useRef(null);

  const parts = useMemo(() => getStructure(project).parts, [project]);
  const n = parts.length;
  const dims = useMemo(
    () => parts.map((_, i) => partDims(style, i, n)),
    [parts, style, n],
  );

  const [fw, fd] = style.footprint;
  const hidden = isolated && !selected;

  // Animation targets
  const targetX = selected ? ISOLATED_X : style.x;
  const targetScale = hidden ? 0 : 1;
  const targetSpread = selected ? (layersOn ? 1 : 0) : layersOn ? PEEK : 0;

  const anim = useRef({ x: style.x, scale: 1, spread: 0 });

  // Wake the on-demand render loop whenever a target changes
  useEffect(() => {
    invalidate();
  }, [targetX, targetScale, targetSpread, invalidate]);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    const a = anim.current;

    a.x = step(a.x, targetX, 9, dt, reduced);
    a.scale = step(a.scale, targetScale, 12, dt, reduced);
    a.spread = step(a.spread, targetSpread, 7, dt, reduced);

    g.position.set(a.x, PLATE_TOP, 0);
    g.scale.setScalar(Math.max(a.scale, 0.001));
    g.visible = a.scale > 0.01;

    // Stack parts bottom → top; part 0 (first in the data) is the top part
    const gap = MathUtils.lerp(style.gapClosed, style.gapOpen, a.spread);
    let y = BASE;
    for (let i = n - 1; i >= 0; i--) {
      const mesh = partRefs.current[i];
      if (!mesh) continue;
      const h = dims[i].h;
      mesh.position.set(
        style.skew * (i - (n - 1) / 2) * a.spread,
        y + h / 2,
        0,
      );
      y += h + gap;
    }

    if (marker.current) {
      const topSkew = style.skew * (0 - (n - 1) / 2) * a.spread;
      marker.current.position.set(
        fw * 0.22 + topSkew,
        y - gap + 0.04,
        fd * 0.22,
      );
    }

    // Keep rendering only while something is still moving
    if (a.x !== targetX || a.scale !== targetScale || a.spread !== targetSpread)
      invalidate();
  });

  const lampMat = selected
    ? MAT.lampOk
    : hovered
      ? MAT.lampHover
      : MAT.lampIdle;
  const edgeColor = hovered ? COLORS.orange : COLORS.graphite;
  const padEdge = selected
    ? COLORS.graphite
    : hovered
      ? COLORS.orange
      : COLORS.steel;

  // Group-level pointer events apply to the bench view only
  const benchHandlers = {
    onPointerOver: (e) => {
      if (isolated) return;
      e.stopPropagation();
      onHover(project.id);
    },
    onPointerOut: (e) => {
      if (isolated) return;
      e.stopPropagation();
      onHover(null);
    },
    onClick: (e) => {
      if (isolated) return;
      e.stopPropagation();
      onSelect(project.id);
    },
  };

  return (
    <group ref={group} position={[style.x, PLATE_TOP, 0]} {...benchHandlers}>
      {/* Mounting pad */}
      <mesh
        geometry={BOX}
        material={MAT.steel}
        position={[0, -0.005, 0]}
        scale={[fw + 0.3, 0.03, fd + 0.3]}
      >
        <Edges color={padEdge} />
      </mesh>

      {/* Status lamp: graphite = idle, orange = hover, green = active */}
      <mesh
        geometry={BOX}
        material={lampMat}
        position={[0, 0.02, fd / 2 + 0.32]}
        scale={[0.36, 0.05, 0.1]}
      />

      {/* Structure parts, driven by layers / pipeline / modules */}
      {parts.map((part, i) => {
        const d = dims[i];
        const isActive = selected && activePartId === part.id;
        const material = isActive ? MAT.active : MAT[d.tone];
        const lineColor = d.tone === "ink" ? COLORS.steel : edgeColor;

        const partHandlers = selected
          ? {
              onPointerOver: (e) => {
                e.stopPropagation();
                onPartActive(part.id);
              },
              onPointerOut: (e) => {
                e.stopPropagation();
                if (e.nativeEvent?.pointerType === "mouse") onPartActive(null);
              },
              onClick: (e) => {
                e.stopPropagation();
                onPartActive(part.id);
              },
            }
          : {};

        return (
          <mesh
            key={part.id}
            ref={(el) => (partRefs.current[i] = el)}
            geometry={style.kind === "drum" ? CYL : BOX}
            material={material}
            scale={d.scale}
            {...partHandlers}
          >
            <Edges color={lineColor} />
          </mesh>
        );
      })}

      {/* Orange accent marker on the top part */}
      <mesh
        ref={marker}
        geometry={BOX}
        material={MAT.marker}
        scale={[0.26, 0.08, 0.26]}
      >
        <Edges color={COLORS.graphite} />
      </mesh>
    </group>
  );
}
