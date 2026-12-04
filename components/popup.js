export function mountPopup(parent) {
  const element = document.createElement("div");
  element.id = "popup";
  element.className = "off";

  const card = document.createElement("div");
  card.className = "card";

  const image = document.createElement("img");
  image.alt = "";
  image.draggable = false;

  const title = document.createElement("h2");

  const text = document.createElement("p");

  const link = document.createElement("a");
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn";
  button.textContent = "Fermer";

  card.append(image, title, text, link, button);
  element.append(card);
  parent.append(element);

  return {
    show({ title: nextTitle, text: nextText, image: src, link: next }) {
      link.textContent = next?.label ?? "";
      link.href = next?.url ?? "";
      link.classList.toggle("off", !next);
      title.textContent = nextTitle;
      text.textContent = nextText;
      image.src = src ?? "";
      image.classList.toggle("off", !src);
      element.classList.remove("off");
    },
    hide() {
      element.classList.add("off");
      image.removeAttribute("src");
    },
    onClose(handler) {
      button.addEventListener("click", handler);
    },
  };
}
