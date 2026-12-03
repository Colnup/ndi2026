function sequence(sheet, state) {
  const entry = sheet?.[state] ?? sheet?.idle;
  if (!Array.isArray(entry) || entry.length === 0) return null;
  if (Array.isArray(entry[0])) return { angles: entry };
  return { frames: entry };
}

function wrapAngle(rad) {
  const turn = Math.PI * 2;
  return ((rad % turn) + turn) % turn;
}

function framesFor(sheet, state, x, z, yaw, cam) {
  const seq = sequence(sheet, state);
  if (!seq) return [];
  if (seq.frames) return seq.frames;
  const count = seq.angles.length;
  const rel = wrapAngle(Math.atan2(cam.x - x, cam.z - z) - yaw);
  const index = Math.round(rel / ((Math.PI * 2) / count)) % count;
  return seq.angles[index] ?? [];
}

function frameCount(sheet, state) {
  const seq = sequence(sheet, state);
  if (!seq) return 0;
  if (seq.frames) return seq.frames.length;
  return seq.angles[0]?.length ?? 0;
}

export function createMob({
  x,
  z,
  yaw = 0,
  sheet,
  state = "idle",
  width = 0.7,
  height = 1,
  fps = 6,
}) {
  let current = state;
  let frame = 0;
  let acc = 0;
  const step = 1 / Math.max(1, fps);

  return {
    kind: "mob",
    x,
    z,
    yaw,
    width,
    height,
    get state() {
      return current;
    },
    setState(next) {
      if (!sheet?.[next] || next === current) return;
      current = next;
      frame = 0;
      acc = 0;
    },
    tick(dt) {
      const count = frameCount(sheet, current);
      if (count <= 1) return;
      acc += dt;
      while (acc >= step) {
        acc -= step;
        frame = current === "death" ? Math.min(count - 1, frame + 1) : (frame + 1) % count;
      }
    },
    texture(cam) {
      const frames = framesFor(sheet, current, x, z, yaw, cam);
      if (frames.length === 0) return null;
      return frames[frame % frames.length];
    },
  };
}
