import { basis, toCamera } from "../camera.js";

export function aimSprite(objects, cam, maxDist = Infinity) {
  const frame = basis(cam.yaw);
  let chosen = null;
  let nearest = maxDist;

  for (let i = 0; i < objects.length; i++) {
    const object = objects[i];
    if (object.x === undefined || object.width === undefined) continue;
    const rel = toCamera(object.x, object.z, cam, frame);
    if (rel.cz < 0.05 || rel.cz >= nearest) continue;
    if (Math.abs(rel.cx) > object.width * 0.5) continue;
    chosen = object;
    nearest = rel.cz;
  }
  return chosen?.onRightClick ? chosen : null;
}
