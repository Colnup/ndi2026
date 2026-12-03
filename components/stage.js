const MOUSE_BODY =
  "M144 16H112A64.07 64.07 0 0 0 48 80v96a64.07 64.07 0 0 0 64 64h32a64.07 64.07 0 0 0 64-64V80A64.07 64.07 0 0 0 144 16Z";
const LEFT_BUTTON = "M128 16H112A64.07 64.07 0 0 0 48 80v40h80Z";
const RIGHT_BUTTON = "M128 16h16a64.07 64.07 0 0 1 64 64v40h-80Z";

function clickIcon(button) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 256 256");
  svg.setAttribute("class", "h-10 w-10 drop-shadow-[0_0_2px_rgba(0,0,0,0.85)]");
  svg.setAttribute("aria-hidden", "true");
  const body = document.createElementNS("http://www.w3.org/2000/svg", "path");
  body.setAttribute("fill", "#3d3d3d");
  body.setAttribute("stroke", "#27272a");
  body.setAttribute("stroke-width", "10");
  body.setAttribute("d", MOUSE_BODY);
  const pressed = document.createElementNS("http://www.w3.org/2000/svg", "path");
  pressed.setAttribute("fill", "#facc15");
  pressed.setAttribute("d", button);
  svg.append(body, pressed);
  return svg;
}

export function mountStage({ width, height }) {
  const element = document.createElement("div");
  element.id = "stage";
  element.className = "relative h-full w-full bg-black";

  const canvas = document.createElement("canvas");
  canvas.id = "view";
  canvas.width = width;
  canvas.height = height;
  canvas.className = "h-full w-full";

  const crosshair = document.createElement("div");
  crosshair.className =
    "pointer-events-none absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-200/70";

  const interact = document.createElement("div");
  interact.className = "pointer-events-none absolute left-[calc(50%+1px)] top-[calc(50%+2px)] hidden";
  const leftIcon = clickIcon(LEFT_BUTTON);
  const rightIcon = clickIcon(RIGHT_BUTTON);
  leftIcon.classList.add("hidden");
  rightIcon.classList.add("hidden");
  interact.append(leftIcon, rightIcon);

  element.append(canvas, crosshair, interact);
  const ctx = canvas.getContext("2d", { alpha: false });

  return {
    element,
    canvas,
    present(image) {
      ctx.putImageData(image, 0, 0);
    },
    setInteract(kind) {
      interact.classList.toggle("hidden", !kind);
      leftIcon.classList.toggle("hidden", kind !== "left");
      rightIcon.classList.toggle("hidden", kind !== "right");
    },
  };
}
