export function pack(r, g, b, a = 255) {
  return ((a & 255) << 24) | ((b & 255) << 16) | ((g & 255) << 8) | (r & 255);
}

export function mixPixel(pixel, shade, fogT, fogR, fogG, fogB) {
  const r0 = (pixel & 255) * shade;
  const g0 = ((pixel >>> 8) & 255) * shade;
  const b0 = ((pixel >>> 16) & 255) * shade;
  const r = r0 + (fogR - r0) * fogT;
  const g = g0 + (fogG - g0) * fogT;
  const b = b0 + (fogB - b0) * fogT;
  return (255 << 24) | ((b + 0.5) << 16) | ((g + 0.5) << 8) | (r + 0.5);
}

export function tintPixel(pixel, tint) {
  if (!tint) return pixel;
  const r = pixel & 255;
  const g = (pixel >>> 8) & 255;
  const b = (pixel >>> 16) & 255;
  const luma = (r * 0.3 + g * 0.59 + b * 0.11) / 255;
  const tone = 0.62 + luma * 0.48;
  return pack(
    Math.min(255, tint[0] * tone),
    Math.min(255, tint[1] * tone),
    Math.min(255, tint[2] * tone),
    (pixel >>> 24) & 255,
  );
}

export function sample(tex, u, v) {
  const mask = tex.size - 1;
  const ui = Math.floor(u * tex.size) & mask;
  const vi = Math.floor(v * tex.size) & mask;
  return tex.data[vi * tex.size + ui];
}
