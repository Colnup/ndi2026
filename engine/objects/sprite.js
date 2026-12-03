export function createSprite({
  x,
  z,
  image,
  width = 0.6,
  height = 0.9,
  base = 0,
  onRightClick = null,
  id = null,
}) {
  return {
    kind: "sprite",
    id,
    x,
    z,
    image,
    width,
    height,
    base,
    onRightClick,
    texture() {
      return image;
    },
  };
}
