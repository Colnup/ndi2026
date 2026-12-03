const RIGHT_CLICK_PATH =
  "M144 16h-32a64.07 64.07 0 0 0-64 64v96a64.07 64.07 0 0 0 64 64h32a64.07 64.07 0 0 0 64-64V80a64.07 64.07 0 0 0-64-64m-8 67.31 39.49-39.49A48.5 48.5 0 0 1 186.66 58l-46 46H136Zm55.78-7.78c.14 1.47.22 3 .22 4.47v24h-28.69Zm-30.37-40.25L136 60.69V32h8a47.7 47.7 0 0 1 17.41 3.28M112 32h8v72H64V80a48.05 48.05 0 0 1 48-48m32 192h-32a48.05 48.05 0 0 1-48-48v-56h128v56a48.05 48.05 0 0 1-48 48";

function rightClickIcon() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 256 256");
  svg.setAttribute("class", "h-10 w-10 drop-shadow-[0_0_2px_rgba(0,0,0,0.85)]");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("fill", "#fbbf24");
  path.setAttribute("stroke", "#18181b");
  path.setAttribute("stroke-width", "8");
  path.setAttribute("d", RIGHT_CLICK_PATH);
  svg.append(path);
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
  interact.className = "pointer-events-none absolute left-[calc(50%+14px)] top-[calc(50%+10px)] hidden";
  interact.append(rightClickIcon());

  element.append(canvas, crosshair, interact);
  const ctx = canvas.getContext("2d", { alpha: false });

  return {
    element,
    canvas,
    present(image) {
      ctx.putImageData(image, 0, 0);
    },
    setInteract(active) {
      interact.classList.toggle("hidden", !active);
    },
  };
}
