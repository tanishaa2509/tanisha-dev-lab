import { BoxGeometry, CylinderGeometry, MeshBasicMaterial, MeshStandardMaterial } from "three";
import { COLORS } from "./theme";

// One unit box + one unit cylinder, scaled per mesh. Everything reuses these.
export const BOX = new BoxGeometry(1, 1, 1);
export const CYL = new CylinderGeometry(0.5, 0.5, 1, 32);

const lit = (color) => new MeshStandardMaterial({ color, roughness: 0.88, metalness: 0 });
const flat = (color) => new MeshBasicMaterial({ color });

export const MAT = {
  // Base plate & mounting pad
  plate: lit(COLORS.plate),
  navy: lit(COLORS.navy),
  pad: lit(COLORS.pad),
  tick: flat(COLORS.cream),

  // Module blocks & exploded layers: Warm Cream, Light Cream, Warm Sand
  panel: lit(COLORS.cream),
  steel: lit(COLORS.sand),
  ink: lit(COLORS.lightCream),
  active: lit(COLORS.coral),

  // Unlit signal & fiducial colours (green strictly for active/verified status lamp)
  marker: flat(COLORS.coral),
  lampIdle: flat(COLORS.slate),
  lampHover: flat(COLORS.coral),
  lampOk: flat(COLORS.green),
};
