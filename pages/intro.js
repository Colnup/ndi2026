const COPY = [
  "Entrez, installez-vous, prenez votre temps : nous sommes ravis de vous accueillir. Ici, nous célébrons les réussites de l'Humanité entre 2006 et 2046 : de grandes inventions, de belles idées, des hasards heureux et quelques curiosités qui nous font encore sourire.",
  "Nous revenons tout juste d'un voyage en 2046. Comme nos souvenirs commencent déjà à s'effacer, nous les avons mis à l'abri dans ces salles, pour les partager avec vous avant qu'ils ne disparaissent.",
  "Flânez à votre rythme, approchez-vous des œuvres et découvrez leur histoire. Et gardez l'œil ouvert : tous les murs ne sont pas aussi solides qu'ils en ont l'air…",
  "Nous vous souhaitons un agréable moment dans notre musée. Et qui sait, peut-être repartirez-vous avec l'envie de construire l'avenir.",
];

export function mountIntro(root, onEnter) {
  const page = document.createElement("main");
  page.id = "intro";

  const kicker = document.createElement("p");
  kicker.className = "kicker";
  kicker.textContent = "Les réussites de l'Humanité · 2006 – 2046";

  const title = document.createElement("h1");
  title.textContent = "Bienvenue dans notre musée !";

  page.append(kicker, title);
  for (const paragraph of COPY) {
    const block = document.createElement("p");
    block.className = "prose";
    block.textContent = paragraph;
    page.append(block);
  }

  const button = document.createElement("button");
  button.type = "button";
  button.id = "enter";
  button.className = "btn";
  button.textContent = "Commencer la visite";
  button.addEventListener("click", onEnter);
  page.append(button);
  root.append(page);
}
