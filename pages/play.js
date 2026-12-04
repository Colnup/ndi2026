import { loadAtlas } from "../content/image.js";
import { loadMap } from "../content/map.js";
import { loadSigns, loadThings } from "../content/things.js";
import { createTextures } from "../content/textures.js";
import { throwConfetti } from "../components/confetti.js";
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
  root.classList.add("play");

  const stage = mountStage({ width: VIEW_W, height: VIEW_H });

  const minimap = mountMinimap();

  // Help panel under the minimap
  const panel = document.createElement("div");
  panel.id = "help";

  const status = document.createElement("p");
  status.id = "status";

  const hints = document.createElement("ul");
  const touchScreen = matchMedia("(pointer: coarse)").matches;
  const controls = touchScreen
    ? [
        ["Flèches", "marcher et tourner"],
        ["Glisser", "regarder"],
        ["Toucher", "lire un objet ou casser des planches"],
      ]
    : [
        ["ZQSD / flèches", "se déplacer"],
        ["Souris", "regarder"],
        ["Maj", "courir"],
        ["Clic gauche", "casser un mur en planches"],
        ["Clic droit", "lire un objet"],
        ["Échap", "pause"],
      ];
  for (const [key, action] of controls) {
    const line = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = key;
    line.append(name, ` : ${action}`);
    hints.append(line);
  }
  panel.append(status, hints);

  const registry = mountRegistry();
  const dpad = mountDpad(stage.element, (code, down) => input.press(code, down));
  stage.element.append(minimap.canvas, panel, registry.element);
  root.append(stage.element);

  const overlay = mountOverlay(stage.element);
  overlay.hide();
  const popup = mountPopup(stage.element);
  const world = buildWorld(loadMap());
  const textures = createTextures();
  const engine = createEngine(VIEW_W, VIEW_H);
  const things = [];

  for (const thing of loadThings()) {
    const object = createSprite({ ...thing, base: thing.kind === "item" ? PEDESTAL_HEIGHT + (thing.float ?? 0) : 0 });
    things.push(object);
    engine.add(object);
    if (thing.kind === "item") engine.add(createPedestal(thing));
  }

  for (const sign of loadSigns()) {
    things.push(sign);
    engine.add(sign);
  }

  let icons = {};
  loadAtlas()
    .then((atlas) => {
      Object.assign(textures, atlas.textures);
      icons = atlas.urls;
    })
    .catch((error) => console.error("Atlas impossible à charger", error));

  const input = createInput(stage.canvas);
  const seen = world.grid.map((row) => row.map(() => false));
  const catalog = loadThings()
    .filter((thing) => thing.kind === "item")
    .map((thing) => ({ id: thing.id }));
  const visited = new Set();
  registry.draw(catalog, visited);

  const cam = createCamera(
    world.start.x + 0.5,
    world.start.z + 0.5,
    initialYaw(world.grid, world.start),
  );
  let playing = false;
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
  // Touch screens: drag to look around, tap to read or break
  let finger = null;
  const tracked = (event) => [...event.changedTouches].find((touch) => touch.identifier === finger?.id);
  stage.canvas.ontouchstart = (event) => {
    event.preventDefault(); // no emulated mouse events
    const touch = event.changedTouches[0];
    finger = { id: touch.identifier, x: touch.clientX, travel: 0 };
  };
  stage.canvas.ontouchmove = (event) => {
    const touch = tracked(event);
    if (!touch) return;
    input.turn((finger.x - touch.clientX) * 2);
    finger.travel += Math.abs(touch.clientX - finger.x);
    finger.x = touch.clientX;
  };
  stage.canvas.ontouchend = (event) => {
    if (!tracked(event) || finger.travel > 8 || !playing) return;
    if (aimed()) readAimed();
    else editAimed();
  };

  let finished = false;
  popup.onClose(() => {
    popup.hide();
    if (!finished && visited.size === catalog.length) return finish();
    begin();
  });

  document.addEventListener("pointerlockchange", () => {
    const locked = document.pointerLockElement === stage.canvas;
    if (locked) captured = true;
    else if (captured && playing) {
      playing = false;
      overlay.show("Pause", "Le musée attend.", "Reprendre");
    }
  });

  startLoop((dt) => {
    if (playing) update(dt);
    draw();
  });

  return { begin };

  function begin() {
    playing = true;
    overlay.hide();
    // No mouse to capture on touch screens: Firefox for Android grants the lock,
    // then drops it at the next touch, which paused the visit
    if (!touchScreen) stage.canvas.requestPointerLock();
  }

  function update(dt) {
    // Yaw grows counter-clockwise on the map: turning right lowers it
    if (input.held("ArrowLeft")) cam.yaw += 1.7 * dt;
    if (input.held("ArrowRight")) cam.yaw -= 1.7 * dt;
    cam.yaw -= input.consumeLook() * 0.0022;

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
  }

  function aimDist(cast) {
    return Math.min(REACH, cast?.dist ?? REACH);
  }

  function aimed() {
    const facing = basis(cam.yaw);
    const cast = raycastGrid(world.grid, cam.x, cam.z, facing.fx, facing.fz);
    return aimSprite(things, cam, aimDist(cast));
  }

  function editAimed() {
    if (aimed()?.kind === "sign") return readAimed();
    const facing = basis(cam.yaw);
    const cast = raycastGrid(world.grid, cam.x, cam.z, facing.fx, facing.fz, REACH);
    if (!cast?.hit || !clearWall(world.grid, cast.hit.x, cast.hit.z)) return;
    world.faces = buildWorld(world).faces;
  }

  function readAimed() {
    const item = aimed();
    if (!item?.onRightClick) return;
    if (item.id) {
      visited.add(item.id);
      registry.draw(catalog, visited);
    }
    playing = false;
    popup.show({ ...item.onRightClick, image: icons[item.image] });
    document.exitPointerLock?.();
  }

  // Shown once, after closing the last exhibit left to see
  function finish() {
    finished = true;
    popup.show({
      title: "Bravo, vous avez tout vu !",
      text: `Les ${catalog.length} œuvres n'ont plus de secret pour vous, pas même celles cachées derrière les planches.\n\nMerci d'avoir pris le temps de flâner avec nous. Grâce à vous, ces souvenirs du futur ne s'effaceront pas : à vous maintenant de le construire.\n\nÀ très bientôt dans notre musée !`,
    });
    throwConfetti(stage.element);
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
    stage.setInteract(item ? (item.kind === "sign" ? "left" : "right") : cell?.breakable ? "left" : null);
    status.textContent = playing ? "Visite le musée" : "En attente";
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
