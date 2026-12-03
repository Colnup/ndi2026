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

export function sample(tex, u, v) {
  const mask = tex.size - 1;
  const ui = Math.floor(u * tex.size) & mask;
  const vi = Math.floor(v * tex.size) & mask;
  return tex.data[vi * tex.size + ui];
}
