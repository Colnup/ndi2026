import { basis, toCamera } from "../camera.js";
import { mixPixel, sample } from "./color.js";
import { projectFace } from "./project.js";
import { rasterWall } from "./raster.js";

const NEAR = 0.05;
const FOG_R = 28;
const FOG_G = 32;
const FOG_B = 48;

function sideFaces(pedestal) {
  const { x, z, size, height } = pedestal;
  const s = size / 2;
  const x0 = x - s;
  const x1 = x + s;
  const z0 = z - s;
  const z1 = z + s;
  const common = { y0: 0, y1: height, texture: "plinth", vScale: 1, uBias: 0 };
  return [
    { ...common, ax: x0, az: z0, bx: x1, bz: z0, nx: 0, nz: -1, shade: 0.92 },
    { ...common, ax: x1, az: z1, bx: x0, bz: z1, nx: 0, nz: 1, shade: 0.74 },
    { ...common, ax: x0, az: z1, bx: x0, bz: z0, nx: -1, nz: 0, shade: 0.84 },
    { ...common, ax: x1, az: z0, bx: x1, bz: z1, nx: 1, nz: 0, shade: 0.68 },
  ];
}

function drawTop(pedestal, cam, view, tex) {
  const { x, z, size, height } = pedestal;
  const b = basis(cam.yaw);
  const s = size / 2;
  const corners = [
    [x - s, z - s, 0, 0],
    [x + s, z - s, 1, 0],
    [x + s, z + s, 1, 1],
    [x - s, z + s, 0, 1],
  ].map(([wx, wz, u, v]) => {
    const p = toCamera(wx, wz, cam, b);
    if (p.cz < NEAR) return null;
    return {
      sx: (p.cx / p.cz) * view.focal + view.width / 2,
      sy: view.height / 2 - ((height - cam.eye) / p.cz) * view.focal,
      cz: p.cz,
      u,
      v,
    };
  });
  if (corners.some((corner) => !corner)) return;
  drawTri(corners[0], corners[1], corners[2], view, tex);
  drawTri(corners[0], corners[2], corners[3], view, tex);
}

function drawTri(a, b, c, view, tex) {
  const den = (b.sy - c.sy) * (a.sx - c.sx) + (c.sx - b.sx) * (a.sy - c.sy);
  if (Math.abs(den) < 1) return;
  const minX = Math.max(0, Math.ceil(Math.min(a.sx, b.sx, c.sx) - 0.5));
  const maxX = Math.min(view.width - 1, Math.floor(Math.max(a.sx, b.sx, c.sx) - 0.5));
  const minY = Math.max(0, Math.ceil(Math.min(a.sy, b.sy, c.sy) - 0.5));
  const maxY = Math.min(view.height - 1, Math.floor(Math.max(a.sy, b.sy, c.sy) - 0.5));
  if (minX > maxX || minY > maxY) return;

  for (let y = minY; y <= maxY; y++) {
    const py = y + 0.5;
    for (let x = minX; x <= maxX; x++) {
      const px = x + 0.5;
      const w0 = ((b.sy - c.sy) * (px - c.sx) + (c.sx - b.sx) * (py - c.sy)) / den;
      const w1 = ((c.sy - a.sy) * (px - c.sx) + (a.sx - c.sx) * (py - c.sy)) / den;
      const w2 = 1 - w0 - w1;
      if (w0 < 0 || w1 < 0 || w2 < 0) continue;
      const z = a.cz * w0 + b.cz * w1 + c.cz * w2;
      if (z >= view.depth[x]) continue;
      const u = a.u * w0 + b.u * w1 + c.u * w2;
      const v = a.v * w0 + b.v * w1 + c.v * w2;
      const fogT = Math.min(0.82, z / 14);
      view.buf[y * view.width + x] = mixPixel(sample(tex, u, v), 1 - fogT * 0.2, fogT, FOG_R, FOG_G, FOG_B);
    }
  }
}

export function drawPedestal(pedestal, cam, textures, view) {
  const tex = textures.plinth;
  if (!tex) return;
  const drawn = [];
  for (const face of sideFaces(pedestal)) {
    const projected = projectFace(face, cam, view);
    if (projected) drawn.push(projected);
  }
  drawn.sort((a, b) => (b.a.cz + b.b.cz) - (a.a.cz + a.b.cz));
  for (const face of drawn) rasterWall(face, view, textures, view, false);
  drawTop(pedestal, cam, view, tex);
}
