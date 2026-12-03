export function raycastGrid(grid, x, z, dx, dz, maxDist = 32) {
  const height = grid.length;
  const width = grid[0].length;
  if (dx === 0 && dz === 0) return null;

  let mapX = Math.floor(x);
  let mapZ = Math.floor(z);
  const stepX = dx === 0 ? 0 : dx > 0 ? 1 : -1;
  const stepZ = dz === 0 ? 0 : dz > 0 ? 1 : -1;
  const deltaX = dx === 0 ? Infinity : Math.abs(1 / dx);
  const deltaZ = dz === 0 ? Infinity : Math.abs(1 / dz);
  let sideX = dx === 0 ? Infinity : (dx > 0 ? mapX + 1 - x : x - mapX) * deltaX;
  let sideZ = dz === 0 ? Infinity : (dz > 0 ? mapZ + 1 - z : z - mapZ) * deltaZ;

  let ahead = null;
  let traveled = 0;

  for (let i = 0; i < width + height + 2; i++) {
    if (sideX < sideZ) {
      mapX += stepX;
      traveled = sideX;
      sideX += deltaX;
    } else {
      mapZ += stepZ;
      traveled = sideZ;
      sideZ += deltaZ;
    }
    if (traveled > maxDist) return null;
    if (mapZ < 0 || mapX < 0 || mapZ >= height || mapX >= width) return ahead ? { ahead, hit: null } : null;
    if (!ahead) ahead = { x: mapX, z: mapZ };
    if (grid[mapZ][mapX].solid) return { ahead, hit: { x: mapX, z: mapZ }, dist: traveled };
  }
  return null;
}

export function clearWall(grid, x, z) {
  const cell = grid[z]?.[x];
  if (!cell?.solid || !cell.breakable) return false;
  cell.solid = false;
  cell.kind = "floor";
  cell.texture = null;
  cell.breakable = false;
  return true;
}
