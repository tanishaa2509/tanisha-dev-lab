// Per-project visual config. Keyed by project.id from src/data/projects.js.
// Structure parts come from the data itself (layers / pipeline / modules).

export const MODULE_STYLE = {
  // Stepped stack: narrow at the top, wide base (deployment)
  threatshield: {
    kind: "slab", x: -2.3, footprint: [1.7, 1.7],
    partH: 0.26, gapClosed: 0.02, gapOpen: 0.5, skew: 0,
  },
  // Thin wide "scene" tiles that fan sideways when opened
  deltaview: {
    kind: "plate", x: 0, footprint: [2.0, 1.4],
    partH: 0.12, gapClosed: 0.02, gapOpen: 0.62, skew: 0.16,
  },
  // Round drums, like soil/sensor canisters
  safeher: {
    kind: "drum", x: 2.3, footprint: [1.8, 1.8],
    partH: 0.38, gapClosed: 0.02, gapOpen: 0.45, skew: 0,
  },
};

const FALLBACK = {
  kind: "slab", x: 0, footprint: [1.6, 1.6],
  partH: 0.26, gapClosed: 0.02, gapOpen: 0.5, skew: 0,
};

export const getStyle = (id) => MODULE_STYLE[id] ?? FALLBACK;

/** Normalises the three different data shapes into { heading, parts } (top → bottom). */
export function getStructure(project) {
  if (project.layers) return { heading: "Layers", parts: project.layers };
  if (project.pipeline) return { heading: "Pipeline", parts: project.pipeline };
  if (project.modules) return { heading: "Modules", parts: project.modules };
  return { heading: "Parts", parts: [] };
}

const DRUM_RADII = [0.78, 0.92, 1];

/** Size + material tone for part `i` of `n` (i = 0 is the top part). */
export function partDims(style, i, n) {
  const [fw, fd] = style.footprint;
  const h = style.partH;

  if (style.kind === "slab") {
    const t = n > 1 ? i / (n - 1) : 1; // 0 top → 1 bottom
    const k = 0.68 + 0.32 * t;
    return { h, scale: [fw * k, h, fd * k], tone: i === n - 1 ? "ink" : "panel" };
  }
  if (style.kind === "drum") {
    const r = DRUM_RADII[Math.min(i, DRUM_RADII.length - 1)];
    return { h, scale: [fw * r, h, fd * r], tone: "panel" };
  }
  return { h, scale: [fw, h, fd], tone: i % 2 ? "steel" : "panel" };
}
