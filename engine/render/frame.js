import { pack } from "./color.js";
import { drawCeilingAndFloor } from "./skyfloor.js";
import { projectFace } from "./project.js";
import { rasterWall } from "./raster.js";
import { rasterSprites } from "./sprites.js";

export function createRenderer(width, height) {
  const pixels = new Uint8ClampedArray(width * height * 4);
  const fov = (72 * Math.PI) / 180;
  return {
    width,
    height,
    pixels,
    buf: new Uint32Array(pixels.buffer),
    image: typeof ImageData !== "undefined" ? new ImageData(pixels, width, height) : null,
    depth: new Float32Array(width),
    colTop: new Int16Array(width),
    colBot: new Int16Array(width),
    fov,
    focal: width / 2 / Math.tan(fov / 2),
  };
}

export function renderFrame(world, cam, textures, renderer, objects) {
  const { buf, depth, colTop, colBot, height } = renderer;
  buf.fill(pack(255, 0, 255) >>> 0);
  depth.fill(Infinity);
  const horizon = height >> 1;
  colTop.fill(horizon);
  colBot.fill(horizon - 1);

  for (let i = 0; i < world.faces.length; i++) {
    const projected = projectFace(world.faces[i], cam, renderer);
    if (projected) rasterWall(projected, renderer, textures, renderer);
  }
  drawCeilingAndFloor(world, cam, textures, renderer);
  rasterSprites(objects, cam, textures, renderer);
}
