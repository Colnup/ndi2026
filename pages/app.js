import { mountIntro } from "./intro.js";
import { mountPlay } from "./play.js";

window.addEventListener("contextmenu", (event) => event.preventDefault(), true);

const root = document.querySelector("#app");

function showIntro() {
  root.replaceChildren();
  mountIntro(root, showPlay);
}

function showPlay() {
  root.replaceChildren();
  mountPlay(root).begin();
}

showIntro();
