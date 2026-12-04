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

// Double arrow. The panel is twice as wide as high, hence the halved rows.
function sign() {
  return makeTexture((set, size) => {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const edge = x < 2 || y < 4 || x > size - 3 || y > size - 5;
        const dy = Math.abs(y - (size - 1) / 2) / 2;
        const tip = Math.min(x, size - 1 - x) - 6;
        const head = tip >= 0 && tip < 14 && dy <= tip;
        const shaft = tip >= 14 && dy <= 4;
        if (edge || head || shaft) set(x, y, 40, 30, 20);
        else set(x, y, 244, 232, 200);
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

export function createTextures() {
  return {
    canvas: canvas(),
    plank: plank(),
    floor: floor(),
    column: column(),
    plinth: plinth(),
    ceiling: ceiling(),
    sign: sign(),
    barrel: barrel(),
  };
}
