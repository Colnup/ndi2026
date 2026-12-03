import { basis, toCamera } from "../camera.js";

const NEAR = 0.05;

export function projectFace(face, cam, view) {
  const b = basis(cam.yaw);
  const midX = (face.ax + face.bx) * 0.5;
  const midZ = (face.az + face.bz) * 0.5;
  const toCamX = cam.x - midX;
  const toCamZ = cam.z - midZ;
  if (face.nx * toCamX + face.nz * toCamZ <= 0.001) return null;

  let p0 = toCamera(face.ax, face.az, cam, b);
  let p1 = toCamera(face.bx, face.bz, cam, b);
  let u0 = face.uBias;
  let u1 = face.uBias + 1;

  const behind0 = p0.cz < NEAR;
  const behind1 = p1.cz < NEAR;
  if (behind0 && behind1) return null;
  if (behind0 || behind1) {
    const t = (NEAR - p0.cz) / (p1.cz - p0.cz);
    const hit = {
      cx: p0.cx + t * (p1.cx - p0.cx),
      cz: NEAR,
    };
    const uHit = u0 + t * (u1 - u0);
    if (behind0) {
      p0 = hit;
      u0 = uHit;
    } else {
      p1 = hit;
      u1 = uHit;
    }
  }

  const floorY = face.y0 ?? 0;
  const ceilY = face.y1 ?? cam.ceiling ?? 1;
  const project = (p) => {
    const sx = (p.cx / p.cz) * view.focal + view.width / 2;
    const yTop = view.height / 2 - ((ceilY - cam.eye) / p.cz) * view.focal;
    const yBot = view.height / 2 - ((floorY - cam.eye) / p.cz) * view.focal;
    return { sx, yTop, yBot, cz: p.cz };
  };

  let a = project(p0);
  let bEnd = project(p1);
  if (a.sx > bEnd.sx) {
    const swapPoint = a;
    a = bEnd;
    bEnd = swapPoint;
    const swapU = u0;
    u0 = u1;
    u1 = swapU;
  }
  if (bEnd.sx < 0 || a.sx >= view.width || bEnd.sx - a.sx < 1e-4) return null;

  return {
    a,
    b: bEnd,
    u0,
    u1,
    shade: face.shade,
    texture: face.texture,
    tint: face.tint,
    vScale: face.vScale ?? cam.ceiling ?? 1,
  };
}
