export function mountPopup(parent) {
  const element = document.createElement("div");
  element.id = "popup";
  element.className = "absolute inset-0 z-20 hidden items-center justify-center bg-zinc-950/80 p-6";

  const card = document.createElement("div");
  card.className = "w-full max-w-md rounded-lg border border-zinc-700 bg-zinc-900 px-6 py-6 text-center";

  const image = document.createElement("img");
  image.className = "mx-auto h-32 w-32 [image-rendering:pixelated]";
  image.alt = "";
  image.draggable = false;

  const title = document.createElement("h2");
  title.className = "mt-4 text-2xl font-semibold";

  const text = document.createElement("p");
  text.className = "mt-3 whitespace-pre-line leading-relaxed text-zinc-300";

  const link = document.createElement("a");
  link.className = "mt-4 block text-amber-400 underline hover:text-amber-300";
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  const button = document.createElement("button");
  button.type = "button";
  button.className =
    "mt-6 rounded bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-amber-400";
  button.textContent = "Fermer";

  card.append(image, title, text, link, button);
  element.append(card);
  parent.append(element);

  return {
    show({ title: nextTitle, text: nextText, image: src, link: next }) {
      link.textContent = next?.label ?? "";
      link.href = next?.url ?? "";
      link.classList.toggle("hidden", !next);
      title.textContent = nextTitle;
      text.textContent = nextText;
      image.src = src ?? "";
      image.classList.toggle("hidden", !src);
      element.classList.remove("hidden");
      element.classList.add("flex");
    },
    hide() {
      element.classList.add("hidden");
      element.classList.remove("flex");
      image.removeAttribute("src");
    },
    onClose(handler) {
      button.addEventListener("click", handler);
    },
  };
}
