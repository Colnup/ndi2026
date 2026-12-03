export function mountRegistry() {
  const element = document.createElement("aside");
  element.id = "registry";
  element.className =
    "pointer-events-none absolute right-4 top-4 w-44 rounded border border-zinc-800 bg-zinc-900/90 px-3 py-2 text-sm";

  const heading = document.createElement("p");
  heading.className = "font-semibold text-zinc-100";

  const list = document.createElement("ul");
  list.className = "mt-2 space-y-1";

  element.append(heading, list);

  return {
    element,
    draw(items, visited) {
      let count = 0;
      list.replaceChildren();
      for (const item of items) {
        const seen = visited.has(item.id);
        if (seen) count += 1;
        const row = document.createElement("li");
        row.className = seen ? "text-amber-200" : "text-zinc-500";
        row.textContent = seen ? `✓ ${item.title}` : item.title;
        list.append(row);
      }
      heading.textContent = `À voir ${count} / ${items.length}`;
    },
  };
}
