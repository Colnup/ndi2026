export const PEDESTAL_SIZE = 0.48;
export const PEDESTAL_HEIGHT = 0.14;

export function createPedestal({ x, z }) {
  return {
    kind: "pedestal",
    x,
    z,
    size: PEDESTAL_SIZE,
    height: PEDESTAL_HEIGHT,
  };
}
