export function createSprite({ x, z, image, width = 0.6, height = 0.9, onRightClick = null }) {
  return {
    kind: "sprite",
    x,
    z,
    image,
    width,
    height,
    onRightClick,
    texture() {
      return image;
    },
  };
}
