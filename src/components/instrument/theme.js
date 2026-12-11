import { Vector3 } from "three";

export const COLORS = {
  bench: "#E7EBED",
  panel: "#F7F8F8",
  graphite: "#11161A",
  orange: "#FF5A1F",
  green: "#1F9D6B",
  steel: "#B7C1C7",
};

// Base plate (world units)
export const PLATE = { w: 7.0, d: 3.2, h: 0.3, panelW: 6.6, panelD: 2.9 };
export const PLATE_TOP = PLATE.h + 0.02; // top of the inset panel

// Camera framing: look at TARGET from VIEW_DIR; distance is computed from the stage aspect
export const TARGET = new Vector3(0, 1.0, 0);
export const VIEW_DIR = new Vector3(0.5, 0.78, 1).normalize();
export const FIT = { halfW: 4.1, halfH: 2.6 };

// Orbit clamps (radians): never below the plate, never upside-down, limited sweep
export const ORBIT = { minPolar: 0.55, maxPolar: 1.3, minAzimuth: -0.95, maxAzimuth: 0.95 };

// Isolated module sits slightly right of centre so the info card never covers it
export const ISOLATED_X = 1.1;

// How far modules "peek" open when Layers is on in the bench view (0 closed → 1 exploded)
export const PEEK = 0.35;
