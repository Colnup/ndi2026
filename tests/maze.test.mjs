import assert from "node:assert/strict";
import { loadMap } from "../content/map.js";
import { loadSigns, loadThings } from "../content/things.js";
import { OFFSETS } from "../content/atlas.generated.js";
import { basis, createCamera, toCamera } from "../engine/camera.js";
import { blocked, move } from "../engine/collision.js";
import { aimSprite } from "../engine/objects/aim.js";
import { createSprite } from "../engine/objects/sprite.js";
import { pack } from "../engine/render/color.js";
import { createRenderer, renderFrame } from "../engine/render/frame.js";
import { projectFace } from "../engine/render/project.js";
import { clearWall, raycastGrid } from "../engine/edit.js";
import { buildWorld } from "../engine/world.js";

const map = loadMap();
assert.equal(map.width, 46);
assert.equal(map.height, 32);
for (const row of map.grid) assert.equal(row.length, map.width);

const world = buildWorld(map);
assert.ok(world.faces.length > 40);

function reachable(grid, start, exit) {
  const h = grid.length;
  const w = grid[0].length;
  const seen = Array.from({ length: h }, () => Array(w).fill(false));
  const queue = [start];
  seen[start.z][start.x] = true;
  while (queue.length) {
    const { x, z } = queue.shift();
    if (x === exit.x && z === exit.z) return true;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx;
      const nz = z + dz;
      if (nz < 0 || nx < 0 || nz >= h || nx >= w || seen[nz][nx] || grid[nz][nx].solid) continue;
      seen[nz][nx] = true;
      queue.push({ x: nx, z: nz });
    }
  }
  return false;
}

assert.deepEqual(map.start, { x: 33, z: 30 });
const [panel] = loadSigns();
// The panel hangs on a wall, in front of a reachable cell
assert.equal(map.grid[22][33].solid, true);
assert.equal(reachable(map.grid, map.start, { x: Math.floor(panel.x), z: Math.floor(panel.z) }), true);

const things = loadThings();
assert.equal(things.length, 21);
assert.equal(new Set(things.map((thing) => thing.id)).size, things.length);
assert.ok(OFFSETS.plank);
for (const thing of things) assert.ok(OFFSETS[thing.image], `sprite absent de l’atlas : ${thing.image}`);
// The orange room is an easter egg behind a breakable plank wall
const cellOf = (thing) => ({ x: Math.floor(thing.x), z: Math.floor(thing.z) });
const inSecretRoom = (thing) => thing.x < 13 && thing.z > 12;
assert.equal(map.grid[11][4].breakable, true);
assert.equal(things.filter(inSecretRoom).length, 3);
for (const thing of things) assert.equal(reachable(map.grid, map.start, cellOf(thing)), !inSecretRoom(thing), thing.id);
const opened = loadMap();
assert.equal(clearWall(opened.grid, 4, 11), true);
for (const thing of things) assert.equal(reachable(opened.grid, opened.start, cellOf(thing)), true, thing.id);
assert.deepEqual(map.grid[0][0].tint, [138, 84, 90]);
assert.deepEqual(map.grid[0][20].tint, [116, 150, 124]);

const cam = createCamera(1.5, 1.5, 0);
assert.equal(blocked(map.grid, 0.5, 1.5, 0.18), true);
const slid = move(map.grid, 1.5, 1.5, -1, 0, 0.18);
assert.equal(slid.x, 1.5);
const stepped = move(map.grid, 1.5, 1.5, 0.2, 0, 0.18);
assert.ok(stepped.x > 1.5);

const view = createRenderer(320, 200);
const face = {
  ax: 1, az: 3, bx: 2, bz: 3,
  nx: 0, nz: -1, texture: "stone", uBias: 0, shade: 1,
};
const projected = projectFace(face, cam, view);
assert.ok(projected);
assert.ok(Math.abs((projected.a.sx + projected.b.sx) / 2 - 160) < 2);
assert.ok(projected.a.cz > 1 && projected.b.cz > 1);

const hidden = projectFace(face, createCamera(1.5, 4.5, 0), view);
assert.equal(hidden, null);

function flat(pixel) {
  const data = new Uint32Array(4);
  data.fill(pixel);
  return { data, size: 2 };
}

const textures = {
  canvas: flat(pack(180, 80, 60)),
  plank: flat(pack(180, 80, 60)),
  column: flat(pack(160, 156, 148)),
  floor: flat(pack(40, 90, 40)),
  ceiling: flat(pack(40, 40, 90)),
};

renderFrame(world, cam, textures, view);
const hole = pack(255, 0, 255) >>> 0;
let holes = 0;
for (let i = 0; i < view.buf.length; i++) {
  if (view.buf[i] === hole) holes++;
}
const center = view.buf[(100 * 320) + 160];
const top = view.buf[160];
const bottom = view.buf[(199 * 320) + 160];
assert.equal(holes, 0);
assert.notEqual(center >>> 16 & 255, 0);
assert.notEqual(top, hole);
assert.notEqual(bottom, hole);

function differ(a, b) {
  let count = 0;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) count++;
  return count;
}

textures.mark = flat(pack(0, 255, 0));
textures.clear = flat(pack(0, 255, 0, 0));
textures.red = flat(pack(255, 0, 0));
textures.blue = flat(pack(0, 0, 255));

renderFrame(world, cam, textures, view);
const bare = view.buf.slice();
renderFrame(world, cam, textures, view, [
  createSprite({ x: 1.5, z: 3.5, image: "mark", width: 0.5, height: 0.8 }),
]);
assert.ok(differ(bare, view.buf) > 0);

const side = createCamera(1.5, 2.5, Math.PI / 2);
renderFrame(world, side, textures, view);
const covered = view.buf.slice();
renderFrame(world, side, textures, view, [
  createSprite({ x: 12.5, z: 2.5, image: "mark", width: 0.4, height: 0.8 }),
]);
assert.equal(differ(covered, view.buf), 0);

renderFrame(world, cam, textures, view);
const solid = view.buf.slice();
renderFrame(world, cam, textures, view, [
  createSprite({ x: 1.5, z: 3.5, image: "clear", width: 0.8, height: 1 }),
]);
assert.equal(differ(solid, view.buf), 0);

renderFrame(world, cam, textures, view, [
  createSprite({ x: 1.5, z: 4.2, image: "blue", width: 0.6, height: 1 }),
  createSprite({ x: 1.5, z: 2.4, image: "red", width: 0.6, height: 1 }),
]);
const stacked = view.buf[(100 * 320) + 160];
assert.ok((stacked & 255) > (stacked >>> 16 & 255));

const room = loadMap([
  "#######",
  "#S....#",
  "#.PP..#",
  "#...C.#",
  "#.....#",
  "#######",
]);
const roomWorld = buildWorld(room);
const cast = raycastGrid(room.grid, 1.5, 1.5, 0, 1);
assert.deepEqual(cast.ahead, { x: 1, z: 2 });
assert.deepEqual(cast.hit, { x: 1, z: 5 });
assert.equal(room.grid[3][4].texture, "column");
assert.equal(room.grid[2][2].breakable, true);
assert.equal(room.grid[3][4].breakable, false);
assert.equal(clearWall(room.grid, 4, 3), false);
assert.equal(room.grid[3][4].solid, true);
const plankAt = (face) => face.texture === "plank" && face.ax === 2 && face.az === 2;
assert.ok(roomWorld.faces.some(plankAt));
assert.equal(clearWall(room.grid, 2, 2), true);
assert.equal(room.grid[2][2].solid, false);
assert.equal(buildWorld(roomWorld).faces.some(plankAt), false);

const nyan = createSprite({
  x: 1.5,
  z: 4,
  image: "nyan",
  width: 0.8,
  height: 0.6,
  onRightClick: { title: "Nyan Cat" },
});
const blocker = createSprite({ x: 1.5, z: 2.5, image: "barrel", width: 0.8, height: 0.7 });
const look = createCamera(1.5, 1.5, 0);
assert.equal(aimSprite([nyan], look, 10), nyan);
assert.equal(aimSprite([nyan], look, 2), null);
assert.equal(aimSprite([blocker, nyan], look, 10), null);
assert.equal(aimSprite([nyan], createCamera(1.5, 1.5, Math.PI / 2), 10), null);

textures.plinth = flat(pack(220, 210, 196));
renderFrame(world, cam, textures, view);
const bareFloor = view.buf.slice();
renderFrame(world, cam, textures, view, [
  { kind: "pedestal", x: 1.5, z: 3.2, size: 0.48, height: 0.08 },
]);
let low = 0;
let high = 0;
for (let i = 0; i < view.buf.length; i++) {
  if (view.buf[i] === bareFloor[i]) continue;
  if (Math.floor(i / view.width) > view.height / 2) low++;
  else high++;
}
assert.ok(low > 0);
assert.ok(low > high);

// Same handedness as the minimap (z points down): facing south, west is on the right
assert.ok(toCamera(-1, 1, createCamera(0, 0, 0), basis(0)).cx > 0);
// Facing east, south is on the right
assert.ok(toCamera(1, 1, createCamera(0, 0, Math.PI / 2), basis(Math.PI / 2)).cx > 0);

// The panel shows up when looking north from the spawn
textures.sign = flat(pack(0, 255, 0));
const north = createCamera(map.start.x + 0.5, map.start.z + 0.5, Math.PI);
const museum = buildWorld(loadMap());
renderFrame(museum, north, textures, view);
const noPanel = view.buf.slice();
renderFrame(museum, north, textures, view, loadSigns());
assert.ok(differ(noPanel, view.buf) > 0);

console.log(`ok — ${world.faces.length} faces, départ (${map.start.x},${map.start.z})`);
