import { loadImageTexture } from "../content/image.js";
import { loadMap } from "../content/map.js";
import { loadThings, mobSheet } from "../content/things.js";
import { createTextures } from "../content/textures.js";
import { mountDpad } from "../components/dpad.js";
import { mountMinimap } from "../components/minimap.js";
import { mountOverlay } from "../components/overlay.js";
import { mountPopup } from "../components/popup.js";
import { mountRegistry } from "../components/registry.js";
import { mountStage } from "../components/stage.js";
import {
  aimSprite,
  basis,
  buildWorld,
  clearWall,
  createCamera,
  createEngine,
  createMob,
  createSprite,
  initialYaw,
  move,
  raycastGrid,
} from "../engine/api.js";
import { createPedestal, PEDESTAL_HEIGHT } from "../engine/objects/pedestal.js";
import { createInput } from "./input.js";

const VIEW_W = 480;
const VIEW_H = 300;
const RADIUS = 0.18;
const SPEED = 2.35;
const REACH = 1.7;

export function mountPlay(root) {
  root.classList.add("relative", "h-full");

  const stage = mountStage({ width: VIEW_W, height: VIEW_H });
  stage.element.className = "absolute inset-0 bg-black";

  const minimap = mountMinimap();
  minimap.canvas.className =
    "pointer-events-none absolute left-4 top-4 h-56 w-72 rounded border border-zinc-800 bg-zinc-900";

  const status = document.createElement("p");
  status.id = "status";
  status.className = "pointer-events-none absolute left-4 top-64 text-sm text-zinc-300";

  const editHint = document.createElement("p");
  editHint.className = "pointer-events-none absolute left-4 top-72 max-w-72 text-sm text-zinc-500";
  editHint.textContent =
    "Clic gauche : briser une planche proche. Clic droit : lire un objet proche et le marquer comme vu.";

  const registry = mountRegistry();
  const dpad = mountDpad(stage.element);
  stage.element.append(minimap.canvas, status, editHint, registry.element);
  root.append(stage.element);

  const overlay = mountOverlay(stage.element);
  overlay.hide();
  const popup = mountPopup(stage.element);
  const world = buildWorld(loadMap());
  const textures = createTextures();
  const engine = createEngine(VIEW_W, VIEW_H);
  const sheet = mobSheet();
  const things = [];

  for (const thing of loadThings()) {
    const object =
      thing.kind === "mob"
        ? createMob({ ...thing, sheet })
        : createSprite({ ...thing, base: thing.kind === "item" ? PEDESTAL_HEIGHT : 0 });
    things.push(object);
    engine.add(object);
    if (thing.kind === "item") engine.add(createPedestal(thing));
    const src = thing.onRightClick?.image;
    if (src && thing.image) {
      loadImageTexture(src)
        .then((tex) => {
          textures[thing.image] = tex;
        })
        .catch(() => {});
    }
  }

  const input = createInput(stage.canvas);
  const seen = world.grid.map((row) => row.map(() => false));
  const catalog = loadThings()
    .filter((thing) => thing.kind === "item")
    .map((thing) => ({ id: thing.id, title: thing.onRightClick.title }));
  const visited = new Set();
  registry.draw(catalog, visited);

  let cam = spawn();
  let playing = false;
  let won = false;
  let captured = false;

  markSeen();
  draw();

  overlay.onStart(begin);
  stage.canvas.addEventListener("click", () => {
    if (!playing) begin();
  });
  stage.canvas.addEventListener("mousedown", (event) => {
    if (!playing) return;
    if (event.button === 0) editAimed();
    if (event.button === 2) readAimed();
  });
  popup.onClose(() => {
    popup.hide();
    begin();
  });

  document.addEventListener("pointerlockchange", () => {
    const locked = document.pointerLockElement === stage.canvas;
    if (locked) captured = true;
    else if (captured && playing && !won) {
      playing = false;
      overlay.show("Pause", "Le musée attend.", "Reprendre");
    }
  });

  startLoop((dt) => {
    if (playing) update(dt);
    engine.tick(dt);
    draw();
  });

  return { begin };

  function spawn() {
    return createCamera(
      world.start.x + 0.5,
      world.start.z + 0.5,
      initialYaw(world.grid, world.start),
    );
  }

  function begin() {
    if (won) {
      cam = spawn();
      for (const row of seen) row.fill(false);
      visited.clear();
      registry.draw(catalog, visited);
      won = false;
      markSeen();
    }
    playing = true;
    overlay.hide();
    stage.canvas.requestPointerLock();
  }

  function update(dt) {
    if (input.held("ArrowLeft")) cam.yaw -= 1.7 * dt;
    if (input.held("ArrowRight")) cam.yaw += 1.7 * dt;
    cam.yaw += input.consumeLook() * 0.0022;

    const pad = input.pad();
    const b = basis(cam.yaw);
    let mx = 0;
    let mz = 0;
    if (pad.up) {
      mx += b.fx;
      mz += b.fz;
    }
    if (pad.down) {
      mx -= b.fx;
      mz -= b.fz;
    }
    if (input.held("q") || input.held("a") || input.held("KeyA") || input.held("KeyQ")) {
      mx -= b.rx;
      mz -= b.rz;
    }
    if (input.held("d") || input.held("KeyD")) {
      mx += b.rx;
      mz += b.rz;
    }
    const len = Math.hypot(mx, mz);
    if (len > 0) {
      const scale = (SPEED * (input.held("ShiftLeft") || input.held("ShiftRight") ? 1.65 : 1) * dt) / len;
      const next = move(world.grid, cam.x, cam.z, mx * scale, mz * scale, RADIUS);
      cam.x = next.x;
      cam.z = next.z;
      markSeen();
    }

    const exit = world.exit;
    const dx = cam.x - (exit.x + 0.5);
    const dz = cam.z - (exit.z + 0.5);
    if (dx * dx + dz * dz < 0.35 * 0.35) {
      won = true;
      playing = false;
      document.exitPointerLock();
      overlay.show("Sortie", "La dernière salle s’ouvre.", "Rejouer");
      status.textContent = "Sortie trouvée";
    }
  }

  function aimDist(cast) {
    return Math.min(REACH, cast?.dist ?? REACH);
  }

  function editAimed() {
    const facing = basis(cam.yaw);
    const cast = raycastGrid(world.grid, cam.x, cam.z, facing.fx, facing.fz, REACH);
    if (!cast?.hit || !clearWall(world.grid, cast.hit.x, cast.hit.z)) return;
    world.faces = buildWorld(world).faces;
  }

  function readAimed() {
    const facing = basis(cam.yaw);
    const cast = raycastGrid(world.grid, cam.x, cam.z, facing.fx, facing.fz);
    const item = aimSprite(things, cam, aimDist(cast));
    if (!item?.onRightClick) return;
    if (item.id) {
      visited.add(item.id);
      registry.draw(catalog, visited);
    }
    playing = false;
    popup.show(item.onRightClick);
    document.exitPointerLock();
  }

  function markSeen() {
    const x = Math.floor(cam.x);
    const z = Math.floor(cam.z);
    if (seen[z]?.[x] !== undefined) seen[z][x] = true;
  }

  function draw() {
    stage.present(engine.render(world, cam, textures));
    minimap.draw(world, cam, seen);
    dpad.set(input.pad());
    const facing = basis(cam.yaw);
    const cast = playing ? raycastGrid(world.grid, cam.x, cam.z, facing.fx, facing.fz) : null;
    const item = playing ? aimSprite(things, cam, aimDist(cast)) : null;
    const cell = cast?.hit && cast.dist <= REACH ? world.grid[cast.hit.z]?.[cast.hit.x] : null;
    stage.setInteract(item ? "right" : cell?.breakable ? "left" : null);
    if (!won) status.textContent = playing ? "Traverse le musée jusqu’à la case dorée" : "En attente";
  }
}

function startLoop(tick) {
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    tick(document.hidden ? 0 : dt);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
