const MOUSE_BODY =
  "M144 16H112A64.07 64.07 0 0 0 48 80v96a64.07 64.07 0 0 0 64 64h32a64.07 64.07 0 0 0 64-64V80A64.07 64.07 0 0 0 144 16Z";
const LEFT_BUTTON = "M128 16H112A64.07 64.07 0 0 0 48 80v40h80Z";
const RIGHT_BUTTON = "M128 16h16a64.07 64.07 0 0 1 64 64v40h-80Z";

function clickIcon(button) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 256 256");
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

  const canvas = document.createElement("canvas");
  canvas.id = "view";
  canvas.width = width;
  canvas.height = height;

  const crosshair = document.createElement("div");
  crosshair.id = "crosshair";

  const interact = document.createElement("div");
  interact.id = "interact";
  interact.className = "off";
  const leftIcon = clickIcon(LEFT_BUTTON);
  const rightIcon = clickIcon(RIGHT_BUTTON);
  leftIcon.classList.add("off");
  rightIcon.classList.add("off");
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
      interact.classList.toggle("off", !kind);
      leftIcon.classList.toggle("off", kind !== "left");
      rightIcon.classList.toggle("off", kind !== "right");
    },
  };
}
