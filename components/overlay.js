export function mountOverlay(parent) {
  const element = document.createElement("div");
  element.id = "overlay";

  const box = document.createElement("div");

  const title = document.createElement("h2");

  const text = document.createElement("p");

  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn";

  box.append(title, text, button);
  element.append(box);
  parent.append(element);

  return {
    onStart(handler) {
      button.addEventListener("click", handler);
    },
    show(nextTitle, nextText, label) {
      title.textContent = nextTitle;
      text.textContent = nextText;
      button.textContent = label;
      element.classList.remove("off");
    },
    hide() {
      element.classList.add("off");
    },
  };
}
