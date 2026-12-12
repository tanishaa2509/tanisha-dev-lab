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
  // Six thin drums, one per documented module
  safeher: {
    kind: "drum", x: 2.3, footprint: [1.8, 1.8],
    partH: 0.2, gapClosed: 0.02, gapOpen: 0.22, skew: 0,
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
  if (project.pipeline) return { heading: "Workflow", parts: project.pipeline };
  if (project.modules) return { heading: "Modules", parts: project.modules };
  return { heading: "Parts", parts: [] };
}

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
    const r = i % 2 === 0 ? 0.86 : 1; // alternating widths read as separate canisters
    return { h, scale: [fw * r, h, fd * r], tone: i % 2 ? "steel" : "panel" };
  }
  return { h, scale: [fw, h, fd], tone: i % 2 ? "steel" : "panel" };
}
