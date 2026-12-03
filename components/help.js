const CONTROLS = [
  "ZQSD : se déplacer",
  "Souris : regarder",
  "Flèches : avancer et tourner",
  "Maj : courir",
  "Échap : pause",
];

export function createHelp() {
  const status = document.createElement("p");
  status.id = "status";
  status.className = "text-sm text-zinc-400";
  status.textContent = "En attente";

  const controls = document.createElement("ul");
  controls.className = "space-y-1 text-sm text-zinc-400";
  for (const line of CONTROLS) {
    const item = document.createElement("li");
    item.textContent = line;
    controls.append(item);
  }

  const note = document.createElement("p");
  note.className = "text-sm leading-relaxed text-zinc-500";
  note.textContent =
    "Chaque case pleine expose ses faces ouvertes. Le canvas les projette avec un tampon de profondeur par colonne.";

  return {
    status,
    controls,
    note,
    setStatus(text) {
      status.textContent = text;
    },
  };
}
