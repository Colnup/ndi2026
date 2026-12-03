import { pack } from "../engine/render/color.js";

export function loadImageTexture(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => {
      const width = image.naturalWidth;
      const height = image.naturalHeight;
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(image, 0, 0);
      const pixels = ctx.getImageData(0, 0, width, height).data;
      const data = new Uint32Array(width * height);
      for (let i = 0; i < data.length; i++) {
        const offset = i * 4;
        data[i] = pack(pixels[offset], pixels[offset + 1], pixels[offset + 2], pixels[offset + 3]);
      }
      resolve({ data, size: width, width, height });
    };
    image.onerror = () => reject(new Error(`Image impossible à charger : ${url}`));
    image.src = url;
  });
}
