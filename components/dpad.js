const ARROWS = [
  { dir: "up", glyph: "▲", cell: "col-start-2 row-start-1" },
  { dir: "left", glyph: "◀", cell: "col-start-1 row-start-2" },
  { dir: "down", glyph: "▼", cell: "col-start-2 row-start-2" },
  { dir: "right", glyph: "▶", cell: "col-start-3 row-start-2" },
];

function paint(key, on) {
  key.dataset.active = on ? "true" : "false";
  key.className = on
    ? `${key.dataset.cell} flex h-11 w-11 items-center justify-center rounded-md bg-amber-400 text-lg text-zinc-950 shadow-lg shadow-amber-500/40`
    : `${key.dataset.cell} flex h-11 w-11 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900/80 text-lg text-zinc-500`;
}

export function mountDpad(parent) {
  const element = document.createElement("div");
  element.id = "dpad";
  element.className =
    "pointer-events-none absolute bottom-5 right-5 grid grid-cols-3 grid-rows-3 gap-1";

  const keys = {};
  for (const arrow of ARROWS) {
    const key = document.createElement("div");
    key.dataset.dir = arrow.dir;
    key.dataset.cell = arrow.cell;
    key.textContent = arrow.glyph;
    paint(key, false);
    keys[arrow.dir] = key;
    element.append(key);
  }
  parent.append(element);

  return {
    element,
    set(state) {
      for (const arrow of ARROWS) paint(keys[arrow.dir], Boolean(state[arrow.dir]));
    },
  };
}
