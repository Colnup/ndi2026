function solidAt(grid, x, z) {
  if (z < 0 || x < 0 || z >= grid.length || x >= grid[0].length) return true;
  return grid[z][x].solid;
}

function uBias(x, z) {
  const n = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

function shadeOf(nx, nz) {
  const light = Math.max(0, nx * -0.4 + nz * -0.9);
  return 0.4 + 0.6 * light;
}

export function buildWorld(map) {
  const { grid } = map;
  const faces = [];
  const h = grid.length;
  const w = grid[0].length;

  for (let z = 0; z < h; z++) {
    for (let x = 0; x < w; x++) {
      const cell = grid[z][x];
      if (!cell.solid) continue;
      const texture = cell.texture;
      if (!solidAt(grid, x, z - 1)) {
        faces.push({
          ax: x, az: z, bx: x + 1, bz: z,
          nx: 0, nz: -1, texture, tint: cell.tint, uBias: uBias(x, z), shade: shadeOf(0, -1),
        });
      }
      if (!solidAt(grid, x, z + 1)) {
        faces.push({
          ax: x + 1, az: z + 1, bx: x, bz: z + 1,
          nx: 0, nz: 1, texture, tint: cell.tint, uBias: uBias(x, z + 1), shade: shadeOf(0, 1),
        });
      }
      if (!solidAt(grid, x - 1, z)) {
        faces.push({
          ax: x, az: z + 1, bx: x, bz: z,
          nx: -1, nz: 0, texture, tint: cell.tint, uBias: uBias(x, z), shade: shadeOf(-1, 0),
        });
      }
      if (!solidAt(grid, x + 1, z)) {
        faces.push({
          ax: x + 1, az: z, bx: x + 1, bz: z + 1,
          nx: 1, nz: 0, texture, tint: cell.tint, uBias: uBias(x + 1, z), shade: shadeOf(1, 0),
        });
      }
    }
  }

  return { ...map, faces };
}
