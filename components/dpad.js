const ARROWS = [
  { dir: "up", glyph: "▲" },
  { dir: "left", glyph: "◀" },
  { dir: "down", glyph: "▼" },
  { dir: "right", glyph: "▶" },
];

function paint(key, on) {
  key.dataset.active = on ? "true" : "false";
}

export function mountDpad(parent) {
  const element = document.createElement("div");
  element.id = "dpad";

  const keys = {};
  for (const arrow of ARROWS) {
    const key = document.createElement("div");
    key.dataset.dir = arrow.dir;
    key.textContent = arrow.glyph;
    paint(key, false);
    keys[arrow.dir] = key;
    element.append(key);
  }
  parent.append(element);

  return {
    set(state) {
      for (const arrow of ARROWS) paint(keys[arrow.dir], Boolean(state[arrow.dir]));
    },
  };
}
