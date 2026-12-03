import { createRenderer, renderFrame } from "./render/frame.js";

export { basis, createCamera, initialYaw } from "./camera.js";
export { move } from "./collision.js";
export { buildWorld } from "./world.js";
export { clearWall, raycastGrid } from "./edit.js";
export { createSprite } from "./objects/sprite.js";
export { aimSprite } from "./objects/aim.js";
export { createMob } from "./objects/mob.js";

export function createEngine(width, height) {
  const renderer = createRenderer(width, height);
  const objects = [];

  return {
    add(object) {
      objects.push(object);
      return object;
    },
    remove(object) {
      const index = objects.indexOf(object);
      if (index >= 0) objects.splice(index, 1);
    },
    tick(dt) {
      for (let i = 0; i < objects.length; i++) objects[i].tick?.(dt);
    },
    render(world, camera, textures) {
      renderFrame(world, camera, textures, renderer, objects);
      return renderer.image;
    },
  };
}
