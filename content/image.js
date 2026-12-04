import { pack } from "../engine/render/color.js";
import { ATLAS_URL, OFFSETS, TILE } from "./atlas.generated.js";

// Cuts the atlas into one renderer texture and one <img> URL per sprite
export async function loadAtlas() {
  const atlas = new Image();
  atlas.src = ATLAS_URL;
  await atlas.decode();

  const canvas = document.createElement("canvas");
  canvas.width = TILE;
  canvas.height = TILE;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });

  const textures = {};
  const urls = {};
  for (const [name, [x, y]] of Object.entries(OFFSETS)) {
    ctx.clearRect(0, 0, TILE, TILE);
    ctx.drawImage(atlas, x, y, TILE, TILE, 0, 0, TILE, TILE);
    const pixels = ctx.getImageData(0, 0, TILE, TILE).data;
    const data = new Uint32Array(TILE * TILE);
    for (let i = 0; i < data.length; i++) {
      const offset = i * 4;
      data[i] = pack(pixels[offset], pixels[offset + 1], pixels[offset + 2], pixels[offset + 3]);
    }
    textures[name] = { data, size: TILE, width: TILE, height: TILE };
    urls[name] = canvas.toDataURL();
  }
  return { textures, urls };
}
