// The arrows are drawn by style.css: ◀ and ▶ turn into emojis on some systems
const ARROWS = ["up", "left", "down", "right"];

function paint(key, on) {
  key.dataset.active = on ? "true" : "false";
}

export function mountDpad(parent, press) {
  const element = document.createElement("div");
  element.id = "dpad";

  const keys = {};
  for (const arrow of ARROWS) {
    const key = document.createElement("div");
    key.dataset.dir = arrow;
    paint(key, false);
    const code = "Arrow" + arrow[0].toUpperCase() + arrow.slice(1);
    key.onpointerdown = () => press(code, true);
    key.onpointerup = key.onpointercancel = key.onpointerleave = () => press(code, false);
    keys[arrow] = key;
    element.append(key);
  }
  parent.append(element);

  return {
    set(state) {
      for (const arrow of ARROWS) paint(keys[arrow], Boolean(state[arrow]));
    },
  };
}
