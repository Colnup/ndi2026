// Sprite names are the file names in assets/, without the size suffix
// Permanent collection: placeholders repeating over their spots
const EXHIBITS = [
  ["golden-goblet", "Calice"],
  ["longsword", "Épée"],
  ["red-gift-box-with-gold-bow", "Cadeau"],
  ["tiktok", "TikTok"],
  ["wooden-treasure-chest", "Coffre"],
];

// Map cells [x, z]
const SPOTS = [
  [2, 2],
  [6, 2],
  [17, 2],
  [23, 2],
  [17, 5],
  [22, 5],
  [2, 6],
  [6, 6],
  [16, 18],
  [23, 18],
  [5, 19],
  [9, 19],
  [20, 21],
  [5, 23],
  [9, 23],
  [16, 23],
  [25, 24],
];

// Temporary exhibition "reliques d'internet", in the blue room
const RELICS = [
  {
    id: "chuck-depart",
    spot: [40, 17],
    image: "cowboy-hat",
    title: "19 mars 2026",
    text: "Chuck Norris est parti combattre la mort.",
  },
  {
    id: "chuck-retour",
    spot: [42, 17],
    image: "cowboy-boot",
    title: "19 mars 2027",
    text: "Chuck Norris a fini son combat et est revenu parmi nous.",
  },
  {
    id: "globe",
    spot: [41, 21],
    image: "globe",
    title: "Globe internet",
    text: "Un globe internet qui lie toutes les nations.\nDate et auteur inconnus.",
  },
  {
    id: "nyan",
    spot: [44, 23],
    image: "nyan-cat",
    title: "Nyan Cat",
    text: "Un symbole des débuts d'internet : un chat au corps de biscuit qui file dans l'espace en laissant un arc-en-ciel. GIF de Christopher Torres, mis en musique sur YouTube en avril 2011.",
    link: { label: "Voir sur YouTube", url: "https://www.youtube.com/watch?v=2yJgwwDcgV8" },
  },
  {
    id: "trollface",
    spot: [42, 25],
    image: "trollface",
    title: "La trollface originale",
    text: "Dessinée sous Paint en septembre 2008 par Carlos Ramirez (Whynne) pour une BD qui moquait l'inutilité du trolling. Elle est devenue le visage des trolls.",
    link: { label: "Son histoire (Wikipédia, en anglais)", url: "https://en.wikipedia.org/wiki/Trollface" },
  },
];

function exhibit(id, [x, z], image, onRightClick) {
  return { kind: "item", id, x: x + 0.5, z: z + 0.5, image, width: 0.6, height: 0.6, onRightClick };
}

// Permanent exhibits repeat until each one gets its final object
export function loadThings() {
  const permanent = SPOTS.map((spot, index) => {
    const [image, title] = EXHIBITS[index % EXHIBITS.length];
    return exhibit(`item-${index + 1}`, spot, image, { title, text: "Description provisoire." });
  });
  const relics = RELICS.map(({ id, spot, image, ...info }) => exhibit(id, spot, image, info));
  return [...permanent, ...relics];
}

// On the wall at the end of the corridor from the spawn, facing south
export function loadSigns() {
  return [
    {
      kind: "sign",
      x: 33.5,
      z: 23.01,
      width: 0.9,
      onRightClick: {
        title: "Orientation",
        text: "Vous trouverez l'exposition permanente à gauche, un univers des 40 dernières années.\n\nÀ votre droite, notre exposition temporaire \"reliques d'internet\"",
      },
    },
  ];
}
