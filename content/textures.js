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

function brick() {
  return makeTexture((set, size) => {
    const brickW = 16;
    const brickH = 8;
    for (let y = 0; y < size; y++) {
      const row = Math.floor(y / brickH);
      const offset = (row % 2) * 8;
      for (let x = 0; x < size; x++) {
        const lx = (x + offset) % brickW;
        const ly = y % brickH;
        const n = noise(x, y);
        if (lx === 0 || ly === 0) set(x, y, 70, 64, 60);
        else set(x, y, 150 + n * 30, 72 + n * 16, 58);
      }
    }
  });
}

function stone() {
  return makeTexture((set, size) => {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const bx = Math.floor(x / 16);
        const by = Math.floor(y / 16);
        const edge = x % 16 === 0 || y % 16 === 0;
        const n = noise(x + bx * 3, y + by * 5);
        if (edge) set(x, y, 48, 50, 56);
        else set(x, y, 110 + n * 40, 112 + n * 36, 118 + n * 30);
      }
    }
  });
}

function moss() {
  return makeTexture((set, size) => {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const edge = x % 16 === 0 || y % 16 === 0;
        const n = noise(x, y);
        const mossy = noise(x >> 2, y >> 2) > 0.45;
        if (edge) set(x, y, 40, 48, 40);
        else if (mossy) set(x, y, 60 + n * 20, 110 + n * 40, 64);
        else set(x, y, 100 + n * 24, 104 + n * 20, 96);
      }
    }
  });
}

function door() {
  return makeTexture((set, size) => {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const frame = x < 4 || x >= size - 4 || y < 3 || y >= size - 3;
        const plank = Math.floor(x / 12) % 2 === 0;
        const n = noise(x, y);
        if (frame) set(x, y, 46, 32, 22);
        else if (x > 26 && x < 38 && y > 10 && y < 28) set(x, y, 120 + n * 20, 150, 170);
        else set(x, y, plank ? 112 + n * 20 : 86 + n * 16, 72, 40);
      }
    }
  });
}

function floor() {
  return makeTexture((set, size) => {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const edge = x < 2 || y < 2;
        const n = noise(x, y);
        if (edge) set(x, y, 54, 48, 42);
        else set(x, y, 96 + n * 18, 86 + n * 14, 70);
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
    stone: stone(),
    brick: brick(),
    moss: moss(),
    door: door(),
    floor: floor(),
    ceiling: ceiling(),
    exit: exitTile(),
    barrel: barrel(),
    mobIdle0: mobFrame(0),
    mobIdle1: mobFrame(2),
  };
}
