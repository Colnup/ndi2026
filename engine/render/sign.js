import { projectFace } from "./project.js";
import { rasterWall } from "./raster.js";

// A panel flat against a wall, visible from the south side
export function drawSign(sign, cam, textures, view) {
  const half = sign.width / 2;
  const face = {
    ax: sign.x - half, az: sign.z, bx: sign.x + half, bz: sign.z,
    nx: 0, nz: 1, y0: 0.35, y1: 0.8, vScale: 1, uBias: 0, shade: 1, texture: "sign",
  };
  const projected = projectFace(face, cam, view);
  if (projected) rasterWall(projected, textures, view, false);
}
