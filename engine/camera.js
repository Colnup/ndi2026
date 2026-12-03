export const CEILING = 1.8;

export function createCamera(x, z, yaw) {
  return { x, z, yaw, eye: 0.5, ceiling: CEILING };
}

export function basis(yaw) {
  const cos = Math.cos(yaw);
  const sin = Math.sin(yaw);
  return {
    rx: cos,
    rz: -sin,
    fx: sin,
    fz: cos,
  };
}

export function toCamera(wx, wz, cam, b) {
  const dx = wx - cam.x;
  const dz = wz - cam.z;
  return {
    cx: dx * b.rx + dz * b.rz,
    cz: dx * b.fx + dz * b.fz,
  };
}

export function initialYaw(grid, start) {
  const options = [
    { yaw: 0, x: 0, z: 1 },
    { yaw: Math.PI / 2, x: 1, z: 0 },
    { yaw: Math.PI, x: 0, z: -1 },
    { yaw: -Math.PI / 2, x: -1, z: 0 },
  ];
  for (const option of options) {
    const cell = grid[start.z + option.z]?.[start.x + option.x];
    if (cell && !cell.solid) return option.yaw;
  }
  return 0;
}
