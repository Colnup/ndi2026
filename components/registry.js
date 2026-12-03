export function mountRegistry() {
  const element = document.createElement("aside");
  element.id = "registry";
  element.className =
    "pointer-events-none absolute right-4 top-4 rounded border border-zinc-800 bg-zinc-900/90 px-5 py-4 text-2xl font-semibold text-zinc-100";

  return {
    element,
    draw(items, visited) {
      let count = 0;
      for (const item of items) if (visited.has(item.id)) count += 1;
      element.textContent = `À voir ${count} / ${items.length}`;
    },
  };
}
