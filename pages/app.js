import { mountIntro } from "./intro.js";
import { mountPlay } from "./play.js";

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
