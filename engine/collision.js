function solidAt(grid, x, z) {
  if (z < 0 || x < 0 || z >= grid.length || x >= grid[0].length) return true;
  return grid[z][x].solid;
}

export function blocked(grid, x, z, radius) {
  const x0 = Math.floor(x - radius);
  const x1 = Math.floor(x + radius);
  const z0 = Math.floor(z - radius);
  const z1 = Math.floor(z + radius);
  for (let cz = z0; cz <= z1; cz++) {
    for (let cx = x0; cx <= x1; cx++) {
      if (!solidAt(grid, cx, cz)) continue;
      const qx = Math.max(cx, Math.min(x, cx + 1));
      const qz = Math.max(cz, Math.min(z, cz + 1));
      const dx = x - qx;
      const dz = z - qz;
      if (dx * dx + dz * dz < radius * radius) return true;
    }
  }
  return false;
}

export function move(grid, x, z, dx, dz, radius) {
  if (!blocked(grid, x + dx, z, radius)) x += dx;
  if (!blocked(grid, x, z + dz, radius)) z += dz;
  return { x, z };
}
