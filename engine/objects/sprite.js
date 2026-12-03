export function createSprite({ x, z, image, width = 0.6, height = 0.9 }) {
  return {
    kind: "sprite",
    x,
    z,
    image,
    width,
    height,
    texture() {
      return image;
    },
  };
}
