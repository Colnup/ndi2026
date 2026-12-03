import { pack } from "../engine/render/color.js";

const SIZE = 64;

function noise(x, y) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function makeTexture(paint) {
  const data = new Uint32Array(SIZE * SIZE);
  const set = (x, y, r, g, b, a = 255) => {
    data[y * SIZE + x] = pack(
      Math.max(0, Math.min(255, r)),
      Math.max(0, Math.min(255, g)),
      Math.max(0, Math.min(255, b)),
      a,
    );
  };
  paint(set, SIZE);
  return { data, size: SIZE };
}

function canvas() {
  return makeTexture((set, size) => {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const weave = (x + y) % 2 === 0 ? 7 : 0;
        const thread = x % 4 === 0 || y % 4 === 0 ? -5 : 0;
        const stroke = Math.sin(x * 0.22 + y * 0.05) * 6 + Math.sin(y * 0.15 + 1.7) * 4;
        const n = (noise(x, y) - 0.5) * 10;
        const tone = 228 + weave + thread + stroke + n;
        set(x, y, tone, tone - 1, tone - 6);
      }
    }
  });
}

function plank() {
  return makeTexture((set, size) => {
    const board = 8;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const seam = x % board === 0;
        const grain = Math.sin((y + x * 0.15) * 0.55) * 7;
        const n = noise(x, y);
        if (seam) set(x, y, 108, 82, 52);
        else set(x, y, 176 + grain + n * 8, 132 + grain * 0.5 + n * 4, 78);
      }
    }
  });
}

function floor() {
  return makeTexture((set, size) => {
    const board = 16;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const seam = y % board === 0;
        const grain = Math.sin((x + y * 0.15) * 0.55) * 7;
        const n = noise(x, y);
        if (seam) set(x, y, 108, 82, 52);
        else set(x, y, 176 + grain + n * 8, 132 + grain * 0.5 + n * 4, 78);
      }
    }
  });
}

function column() {
  const band = [
    [236, 231, 223],
    [244, 240, 233],
    [233, 227, 218],
    [220, 213, 202],
    [212, 205, 193],
    [220, 213, 202],
    [233, 227, 218],
    [242, 237, 229],
    [237, 232, 223],
    [226, 219, 208],
    [214, 206, 194],
    [208, 200, 187],
    [214, 206, 194],
    [226, 219, 208],
    [235, 229, 220],
    [245, 241, 234],
  ];
  return makeTexture((set, size) => {
    const cell = size / band.length;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const i = Math.min(band.length - 1, Math.floor(x / cell));
        const [r, g, b] = band[i];
        const n = (noise(i, Math.floor(y / cell)) - 0.5) * 5;
        set(x, y, r + n, g + n, b + n * 0.65);
      }
    }
  });
}

function plinth() {
  return makeTexture((set, size) => {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const rim = x < 4 || y < 4 || x > size - 5 || y > size - 5;
        const n = (noise(x, y) - 0.5) * 10;
        if (rim) set(x, y, 156 + n, 148 + n, 138);
        else set(x, y, 214 + n, 206 + n * 0.8, 194);
      }
    }
  });
}

function ceiling() {
  return makeTexture((set, size) => {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const seam = y % 16 === 0;
        const n = noise(x, y);
        if (seam) set(x, y, 36, 38, 48);
        else set(x, y, 62 + n * 12, 66 + n * 12, 82);
      }
    }
  });
}

function exitTile() {
  return makeTexture((set, size) => {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const edge = x < 3 || y < 3 || x > size - 4 || y > size - 4;
        const cross = Math.abs(x - y) < 3 || Math.abs(x + y - size) < 3;
        if (edge) set(x, y, 120, 84, 20);
        else if (cross) set(x, y, 255, 214, 90);
        else set(x, y, 214, 160, 40);
      }
    }
  });
}

function barrel() {
  return makeTexture((set, size) => {
    const c = (size - 1) / 2;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = (x - c) / (size * 0.3);
        const dy = (y - c) / (size * 0.42);
        if (dx * dx + dy * dy > 1) continue;
        const band = Math.floor(y / 9) % 2 === 0;
        const n = noise(x, y);
        if (Math.abs(dx) > 0.82) set(x, y, 70, 46, 28);
        else if (band) set(x, y, 96 + n * 18, 62, 34);
        else set(x, y, 148 + n * 20, 96, 48);
      }
    }
  });
}

function mobFrame(bob) {
  return makeTexture((set, size) => {
    const cx = (size - 1) / 2;
    const body = (x, y) => {
      const dx = (x - cx) / 10;
      const dy = (y - (18 + bob)) / 9;
      return dx * dx + dy * dy <= 1;
    };
    const head = (x, y) => {
      const dx = (x - cx) / 14;
      const dy = (y - (40 + bob)) / 16;
      return dx * dx + dy * dy <= 1;
    };
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const arm = y > 30 && y < 48 && x > cx - 22 - bob && x < cx - 12 - bob;
        const eye = y > 38 && y < 44 && x > cx + 2 && x < cx + 7;
        if (head(x, y)) set(x, y, eye ? 240 : 168, eye ? 220 : 48, eye ? 64 : 42);
        else if (body(x, y)) set(x, y, 92, 36, 36);
        else if (arm) set(x, y, 140, 64, 48);
      }
    }
  });
}

export function createTextures() {
  return {
    canvas: canvas(),
    plank: plank(),
    floor: floor(),
    column: column(),
    plinth: plinth(),
    ceiling: ceiling(),
    exit: exitTile(),
    barrel: barrel(),
    mobIdle0: mobFrame(0),
    mobIdle1: mobFrame(2),
  };
}
