export function mountMinimap() {
  const canvas = document.createElement("canvas");
  canvas.id = "minimap";
  canvas.width = 410;
  canvas.height = 310;
  canvas.className =
    "pointer-events-none absolute left-4 top-4 h-56 w-72 rounded border border-zinc-800 bg-zinc-900";
  const ctx = canvas.getContext("2d");

  return {
    canvas,
    draw(world, cam, seen) {
      const { grid, width, height } = world;
      const size = Math.min(canvas.width / width, canvas.height / height);
      ctx.fillStyle = "#09090b";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let z = 0; z < height; z++) {
        for (let x = 0; x < width; x++) {
          const cell = grid[z][x];
          if (cell.solid) ctx.fillStyle = "#18181b";
          else if (cell.kind === "exit" && seen[z][x]) ctx.fillStyle = "#f59e0b";
          else if (seen[z][x]) ctx.fillStyle = "#52525b";
          else ctx.fillStyle = "#27272a";
          ctx.fillRect(Math.floor(x * size), Math.floor(z * size), Math.ceil(size), Math.ceil(size));
        }
      }

      const px = cam.x * size;
      const pz = cam.z * size;
      ctx.fillStyle = "rgba(251, 191, 36, 0.35)";
      ctx.beginPath();
      ctx.moveTo(px, pz);
      ctx.lineTo(
        px + Math.sin(cam.yaw - 0.5) * size * 2.2,
        pz + Math.cos(cam.yaw - 0.5) * size * 2.2,
      );
      ctx.lineTo(
        px + Math.sin(cam.yaw + 0.5) * size * 2.2,
        pz + Math.cos(cam.yaw + 0.5) * size * 2.2,
      );
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#fbbf24";
      ctx.beginPath();
      ctx.arc(px, pz, Math.max(2, size * 0.28), 0, Math.PI * 2);
      ctx.fill();
    },
  };
}
