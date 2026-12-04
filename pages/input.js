const HELD_SCROLL = new Set([
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "Space",
  "z",
  "q",
  "s",
  "d",
  "w",
  "a",
]);

export function createInput(canvas) {
  const keys = new Set();
  let look = 0;

  const remember = (event, down) => {
    const token = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (down) {
      keys.add(event.code);
      keys.add(token);
    } else {
      keys.delete(event.code);
      keys.delete(token);
    }
    if (HELD_SCROLL.has(event.code) || HELD_SCROLL.has(token)) event.preventDefault();
  };

  window.addEventListener("keydown", (event) => remember(event, true));
  window.addEventListener("keyup", (event) => remember(event, false));
  document.addEventListener("mousemove", (event) => {
    if (document.pointerLockElement === canvas) look += event.movementX;
  });

  const held = (code) => keys.has(code);

  return {
    held,
    // On-screen arrows and finger drags stand in for the keyboard and the mouse
    press(code, down) {
      if (down) keys.add(code);
      else keys.delete(code);
    },
    turn(pixels) {
      look += pixels;
    },
    consumeLook() {
      const value = look;
      look = 0;
      return value;
    },
    pad() {
      const up = held("z") || held("w") || held("ArrowUp") || held("KeyW") || held("KeyZ");
      const down = held("s") || held("ArrowDown") || held("KeyS");
      const left = held("q") || held("a") || held("ArrowLeft") || held("KeyA") || held("KeyQ");
      const right = held("d") || held("ArrowRight") || held("KeyD");
      return { up, down, left, right };
    },
  };
}
