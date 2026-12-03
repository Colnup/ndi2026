import { basis } from "../camera.js";
import { mixPixel, sample } from "./color.js";

const FOG_R = 28;
const FOG_G = 32;
const FOG_B = 48;

export function drawCeilingAndFloor(world, cam, textures, target) {
  const { buf, colTop, colBot, width, height, focal } = target;
  const b = basis(cam.yaw);
  const { grid } = world;

  for (let x = 0; x < width; x++) {
    const screenX = x + 0.5 - width / 2;
    const top = colTop[x];
    const bot = colBot[x];

    for (let y = 0; y < top; y++) {
      const row = y + 0.5 - height / 2;
      const cz = -((cam.ceiling ?? 1) - cam.eye) * focal / row;
      const wx = cam.x + ((screenX * cz) / focal) * b.rx + cz * b.fx;
      const wz = cam.z + ((screenX * cz) / focal) * b.rz + cz * b.fz;
      buf[y * width + x] = mixPixel(
        sample(textures.ceiling, wx, wz),
        0.55,
        Math.min(0.88, cz / 16),
        FOG_R,
        FOG_G,
        FOG_B,
      );
    }

    for (let y = bot + 1; y < height; y++) {
      const row = y + 0.5 - height / 2;
      const cz = (cam.eye * focal) / row;
      const wx = cam.x + ((screenX * cz) / focal) * b.rx + cz * b.fx;
      const wz = cam.z + ((screenX * cz) / focal) * b.rz + cz * b.fz;
      const cell = grid[Math.floor(wz)]?.[Math.floor(wx)];
      const tex = cell?.kind === "exit" ? textures.exit : textures.floor;
      buf[y * width + x] = mixPixel(
        sample(tex, wx, wz),
        0.8,
        Math.min(0.88, cz / 16),
        FOG_R,
        FOG_G,
        FOG_B,
      );
    }
  }
}
