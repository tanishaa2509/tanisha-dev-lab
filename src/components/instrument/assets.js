import { BoxGeometry, CylinderGeometry, MeshBasicMaterial, MeshStandardMaterial } from "three";
import { COLORS } from "./theme";

// One unit box + one unit cylinder, scaled per mesh. Everything reuses these.
export const BOX = new BoxGeometry(1, 1, 1);
export const CYL = new CylinderGeometry(0.5, 0.5, 1, 32);

const lit = (color) => new MeshStandardMaterial({ color, roughness: 0.9, metalness: 0 });
const flat = (color) => new MeshBasicMaterial({ color });

export const MAT = {
  panel: lit(COLORS.panel),
  steel: lit(COLORS.steel),
  ink: lit(COLORS.graphite),
  active: lit(COLORS.orange), // highlighted part in the exploded view

  // Unlit "signal" colours stay exactly on-palette
  marker: flat(COLORS.orange),
  lampIdle: flat(COLORS.graphite),
  lampHover: flat(COLORS.orange),
  lampOk: flat(COLORS.green), // selected / active module
};
