import { useCallback, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import InstrumentScene from "./InstrumentScene";
import InstrumentOverlay from "./InstrumentOverlay";
import { useCompact, usePrefersReducedMotion } from "./hooks";
import "./instrument.css";

export default function Instrument() {
  const reduced = usePrefersReducedMotion();
  const compact = useCompact();

  const [selectedId, setSelectedId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [layersOn, setLayersOn] = useState(false);
  const [activePartId, setActivePartId] = useState(null);

  const select = useCallback((id) => {
    setSelectedId(id);
    setHoveredId(null);
    setActivePartId(null);
    setLayersOn(true); // isolating a module opens its structure
  }, []);

  const reset = useCallback(() => {
    setSelectedId(null);
    setHoveredId(null);
    setActivePartId(null);
    setLayersOn(false);
  }, []);

  const toggleLayers = useCallback(() => setLayersOn((v) => !v), []);

  // Escape returns to the full bench view
  useEffect(() => {
    if (!selectedId) return;
    const onKey = (e) => e.key === "Escape" && reset();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId, reset]);

  return (
    <div
      className="instrument-stage instrument"
      role="group"
      aria-label="Interactive 3D instrument with three project modules"
      data-compact={compact}
      data-hot={hoveredId && !selectedId ? "true" : "false"}
    >
      <div className="instrument__canvas" aria-hidden="true">
        <Canvas
          flat /* no tone mapping: palette colours stay exact */
          frameloop="demand" /* renders only when something changes */
          dpr={[1, compact ? 1.5 : 1.75]}
          camera={{ fov: 32, near: 0.1, far: 60, position: [6, 6, 10] }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          onPointerMissed={() => selectedId && reset()}
        >
          <InstrumentScene
            selectedId={selectedId}
            hoveredId={hoveredId}
            layersOn={layersOn}
            activePartId={activePartId}
            reduced={reduced}
            compact={compact}
            onHover={setHoveredId}
            onSelect={select}
            onPartActive={setActivePartId}
          />
        </Canvas>
      </div>

      <span
        className="instrument-stage__tick instrument-stage__tick--tl"
        aria-hidden="true"
      />
      <span
        className="instrument-stage__tick instrument-stage__tick--tr"
        aria-hidden="true"
      />
      <span
        className="instrument-stage__tick instrument-stage__tick--bl"
        aria-hidden="true"
      />
      <span
        className="instrument-stage__tick instrument-stage__tick--br"
        aria-hidden="true"
      />

      <InstrumentOverlay
        selectedId={selectedId}
        hoveredId={hoveredId}
        layersOn={layersOn}
        activePartId={activePartId}
        compact={compact}
        onSelect={select}
        onReset={reset}
        onToggleLayers={toggleLayers}
        onHover={setHoveredId}
        onPartActive={setActivePartId}
      />
    </div>
  );
}
