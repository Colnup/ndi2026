import { basis, toCamera } from "../camera.js";
import { mixPixel } from "./color.js";
import { drawPedestal } from "./pedestal.js";
import { drawSign } from "./sign.js";

const NEAR = 0.05;
const FOG_R = 28;
const FOG_G = 32;
const FOG_B = 48;

function sampleClamp(tex, u, v) {
  if (u < 0 || v < 0 || u >= 1 || v >= 1) return 0;
  const width = tex.width ?? tex.size;
  const height = tex.height ?? tex.size;
  const ui = Math.min(width - 1, Math.floor(u * width));
  const vi = Math.min(height - 1, Math.floor(v * height));
  return tex.data[vi * width + ui];
}

function drawBillboard(sprite, view) {
  const { buf, depth, width, height } = view;
  const { cz, tex, screenX, halfW, yTop, yBot } = sprite;
  const xStart = Math.max(0, Math.ceil(screenX - halfW));
  const xEnd = Math.min(width - 1, Math.floor(screenX + halfW - 1e-6));
  if (xStart > xEnd) return;

  const ySpan = yBot - yTop;
  if (ySpan < 1) return;
  const yStart = Math.max(0, Math.ceil(yTop - 0.5));
  const yEnd = Math.min(height - 1, Math.floor(yBot - 0.5 - 1e-6));
  if (yStart > yEnd) return;

  const span = halfW * 2;
  const left = screenX - halfW;
  const fogT = Math.min(0.82, cz / 14);
  const shade = 0.92 * (1 - fogT * 0.35);

  for (let x = xStart; x <= xEnd; x++) {
    if (cz >= depth[x]) continue;
    const u = (x + 0.5 - left) / span;
    let index = yStart * width + x;
    for (let y = yStart; y <= yEnd; y++) {
      const v = (y + 0.5 - yTop) / ySpan;
      const pixel = sampleClamp(tex, u, v);
      if ((pixel >>> 24) !== 0) {
        buf[index] = mixPixel(pixel, shade, fogT, FOG_R, FOG_G, FOG_B);
      }
      index += width;
    }
  }
}

export function rasterSprites(objects, cam, textures, view) {
  if (!objects?.length) return;
  const b = basis(cam.yaw);
  const visible = [];

  for (let i = 0; i < objects.length; i++) {
    const object = objects[i];
    const rel = toCamera(object.x, object.z, cam, b);
    // A wall panel can be partly visible with its centre behind the camera
    if (object.kind === "sign") {
      visible.push({ kind: "sign", cz: rel.cz, object });
      continue;
    }
    if (rel.cz < NEAR) continue;
    if (object.kind === "pedestal") {
      visible.push({ kind: "pedestal", cz: rel.cz, object });
      continue;
    }
    const name = object.texture();
    const tex = textures[name];
    if (!tex) continue;

    const scale = view.focal / rel.cz;
    const screenX = (rel.cx / rel.cz) * view.focal + view.width / 2;
    const halfW = object.width * 0.5 * scale;
    const base = object.base ?? 0;
    const yTop = view.height / 2 - ((base + object.height - cam.eye) / rel.cz) * view.focal;
    const yBot = view.height / 2 - ((base - cam.eye) / rel.cz) * view.focal;
    visible.push({ kind: "sprite", cz: rel.cz, tex, screenX, halfW, yTop, yBot });
  }

  visible.sort((a, b) => b.cz - a.cz || (a.kind === b.kind ? 0 : a.kind === "pedestal" ? -1 : 1));
  for (let i = 0; i < visible.length; i++) {
    const entry = visible[i];
    if (entry.kind === "pedestal") drawPedestal(entry.object, cam, textures, view);
    else if (entry.kind === "sign") drawSign(entry.object, cam, textures, view);
    else drawBillboard(entry, view);
  }
}
