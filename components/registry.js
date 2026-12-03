export function mountRegistry() {
  const element = document.createElement("aside");
  element.id = "registry";
  element.className =
    "pointer-events-none absolute right-4 top-4 w-80 rounded border border-zinc-800 bg-zinc-900/90 px-4 py-3 text-lg";

  const heading = document.createElement("p");
  heading.className = "text-xl font-semibold text-zinc-100";

  const list = document.createElement("ul");
  list.className = "mt-3 space-y-1.5";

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
