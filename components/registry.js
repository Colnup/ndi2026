export function mountRegistry() {
  const element = document.createElement("aside");
  element.id = "registry";

  return {
    element,
    draw(items, visited) {
      let count = 0;
      for (const item of items) if (visited.has(item.id)) count += 1;
      element.textContent = `À voir ${count} / ${items.length}`;
    },
  };
}
