const COPY = [
  "Entrez, installez-vous, prenez votre temps : nous sommes ravis de vous accueillir. Ici, nous célébrons les réussites de l'Humanité entre 2006 et 2046 : de grandes inventions, de belles idées, des hasards heureux et quelques curiosités qui nous font encore sourire.",
  "Nous revenons tout juste d'un voyage en 2046. Comme nos souvenirs commencent déjà à s'effacer, nous les avons mis à l'abri dans ces salles, pour les partager avec vous avant qu'ils ne disparaissent.",
  "Flânez à votre rythme, approchez-vous des œuvres et découvrez leur histoire. Et gardez l'œil ouvert : tous les murs ne sont pas aussi solides qu'ils en ont l'air…",
  "Nous vous souhaitons un agréable moment dans notre musée. Et qui sait, peut-être repartirez-vous avec l'envie de construire l'avenir.",
];

export function mountIntro(root, onEnter) {
  const page = document.createElement("main");
  page.id = "intro";
  // my-auto centres the page and still lets it scroll on short screens
  page.className = "mx-auto my-auto flex w-full max-w-2xl flex-col px-6 py-10";

  const kicker = document.createElement("p");
  kicker.className = "text-xs uppercase tracking-[0.22em] text-amber-500";
  kicker.textContent = "Les réussites de l'Humanité · 2006 – 2046";

  const title = document.createElement("h1");
  title.className = "mt-2 text-4xl font-semibold tracking-tight";
  title.textContent = "Bienvenue dans notre musée !";

  page.append(kicker, title);
  for (const paragraph of COPY) {
    const block = document.createElement("p");
    block.className = "mt-4 leading-relaxed text-zinc-300";
    block.textContent = paragraph;
    page.append(block);
  }

  const button = document.createElement("button");
  button.type = "button";
  button.id = "enter";
  button.className =
    "mt-8 w-fit rounded bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-amber-400";
  button.textContent = "Commencer la visite";
  button.addEventListener("click", onEnter);
  page.append(button);
  root.append(page);
}
