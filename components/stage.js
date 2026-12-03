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

  element.append(canvas, crosshair);
  const ctx = canvas.getContext("2d", { alpha: false });

  return {
    element,
    canvas,
    present(image) {
      ctx.putImageData(image, 0, 0);
    },
  };
}
