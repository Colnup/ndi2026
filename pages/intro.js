const COPY = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
];

export function mountIntro(root, onEnter) {
  const page = document.createElement("main");
  page.id = "intro";
  page.className = "mx-auto flex h-full w-full max-w-2xl flex-col justify-center px-6 py-16";

  const kicker = document.createElement("p");
  kicker.className = "text-xs uppercase tracking-[0.22em] text-amber-500";
  kicker.textContent = "fausse 3D";

  const title = document.createElement("h1");
  title.className = "mt-2 text-4xl font-semibold tracking-tight";
  title.textContent = "Couloir";

  const lead = document.createElement("p");
  lead.className = "mt-6 text-sm uppercase tracking-[0.18em] text-zinc-500";
  lead.textContent = "Présentation";

  page.append(kicker, title, lead);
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
  button.textContent = "Entrer dans le labyrinthe";
  button.addEventListener("click", onEnter);
  page.append(button);
  root.append(page);
}
