export function mountOverlay(parent) {
  const element = document.createElement("div");
  element.id = "overlay";
  element.className = "absolute inset-0 flex items-center justify-center bg-zinc-950/75";

  const box = document.createElement("div");
  box.className = "max-w-md px-6 text-center";

  const title = document.createElement("h2");
  title.className = "text-3xl font-semibold";

  const text = document.createElement("p");
  text.className = "mt-3 leading-relaxed text-zinc-300";

  const button = document.createElement("button");
  button.type = "button";
  button.className =
    "mt-6 rounded bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-amber-400";

  box.append(title, text, button);
  element.append(box);
  parent.append(element);

  return {
    element,
    onStart(handler) {
      button.addEventListener("click", handler);
    },
    show(nextTitle, nextText, label) {
      title.textContent = nextTitle;
      text.textContent = nextText;
      button.textContent = label;
      element.classList.remove("hidden");
    },
    hide() {
      element.classList.add("hidden");
    },
  };
}
