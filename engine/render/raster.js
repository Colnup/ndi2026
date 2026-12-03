import { mixPixel, sample, tintPixel } from "./color.js";

const FOG_R = 28;
const FOG_G = 32;
const FOG_B = 48;

export function rasterWall(face, view, textures, target, writeDepth = true) {
  const { buf, depth, colTop, colBot, width, height } = target;
  const { a, b, u0, u1, shade } = face;
  const tex = textures[face.texture];
  const span = b.sx - a.sx;
  const xStart = Math.max(0, Math.ceil(a.sx - 0.5));
  const xEnd = Math.min(width - 1, Math.floor(b.sx - 0.5 - 1e-6));
  if (xStart > xEnd) return;

  const invZ0 = 1 / a.cz;
  const invZ1 = 1 / b.cz;
  const uOverZ0 = u0 * invZ0;
  const uOverZ1 = u1 * invZ1;

  for (let x = xStart; x <= xEnd; x++) {
    const t = (x + 0.5 - a.sx) / span;
    const invZ = invZ0 + (invZ1 - invZ0) * t;
    const z = 1 / invZ;
    if (z >= depth[x]) continue;

    const yTop = a.yTop + (b.yTop - a.yTop) * t;
    const yBot = a.yBot + (b.yBot - a.yBot) * t;
    const ySpan = yBot - yTop;
    if (ySpan < 1) continue;

    const yStart = Math.max(0, Math.ceil(yTop - 0.5));
    const yEnd = Math.min(height - 1, Math.floor(yBot - 0.5 - 1e-6));
    if (writeDepth) {
      depth[x] = z;
      colTop[x] = yStart;
      colBot[x] = yEnd;
    }
    if (yStart > yEnd) continue;

    const u = (uOverZ0 + (uOverZ1 - uOverZ0) * t) * z;
    const fogT = Math.min(0.82, z / 14);
    const lit = face.tint ? 0.82 + 0.18 * shade : shade;
    const columnShade = lit * (1 - fogT * 0.35);
    let index = yStart * width + x;
    for (let y = yStart; y <= yEnd; y++) {
      const v = ((y + 0.5 - yTop) / ySpan) * (face.vScale ?? 1);
      buf[index] = mixPixel(tintPixel(sample(tex, u, v), face.tint), columnShade, fogT, FOG_R, FOG_G, FOG_B);
      index += width;
    }
  }
}
