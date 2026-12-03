import { createRenderer, renderFrame } from "./render/frame.js";

export { basis, createCamera, initialYaw } from "./camera.js";
export { move } from "./collision.js";
export { buildWorld } from "./world.js";
export { clearWall, raycastGrid } from "./edit.js";
export { createSprite } from "./objects/sprite.js";
export { aimSprite } from "./objects/aim.js";

export function createEngine(width, height) {
  const renderer = createRenderer(width, height);
  const objects = [];

  return {
    add(object) {
      objects.push(object);
    },
    render(world, camera, textures) {
      renderFrame(world, camera, textures, renderer, objects);
      return renderer.image;
    },
  };
}
