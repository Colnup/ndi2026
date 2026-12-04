// Cells are map [x, z]. Image names are the files in assets/, without the size suffix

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

// "Humanités", in the grey room
const HUMANITIES = [
  {
    id: "toupie",
    spot: [17, 19],
    image: "spinning-top",
    title: "La toupie d'Inception",
    text: "Le totem de Cobb dans le film de Christopher Nolan (2010). Tant qu'elle tourne sans tomber, vous rêvez encore.",
  },
  {
    id: "casque",
    spot: [23, 19],
    image: "vinyl",
    title: "Casque jaune de Daft Punk",
    text: "Le duo français a fait du casque son visage.\nAlbum : Random Access Memories (RAM), 2013.",
  },
  {
    id: "buste",
    spot: [17, 23],
    image: "marble-bust",
    title: "Buste de Rémi Synave",
    text: "Marbre. Il célèbre l'avènement d'un grand philosophe : dans les années 2040, au soir de sa vie, Rémi Synave livra une pensée qui fit école.",
  },
  {
    id: "sabre",
    spot: [23, 23],
    image: "lightsabers",
    title: "Sabre laser",
    text: "Tiré de « Star Wars 14 : Le retour de Palpatine 2 ; il était toujours pas mort ».",
  },
];

// "Le monde de l'informatique", in the green room
const COMPUTING = [
  {
    id: "ipod",
    spot: [17, 2],
    image: "ipod",
    title: "L'iPod",
    text: "Lancé par Apple en 2001, ce baladeur a mis des milliers de morceaux dans la poche.",
  },
  {
    id: "bitcoin",
    spot: [23, 2],
    image: "bitcoin",
    title: "Pièce Bitcoin",
    text: "Monnaie numérique décrite en 2008 sous le pseudonyme Satoshi Nakamoto, en service depuis 2009. Elle n'a jamais eu de pièce officielle.",
  },
  {
    id: "claude",
    spot: [20, 5],
    image: "claude-logo",
    title: "Claude",
    text: "Assistant d'intelligence artificielle créé par l'entreprise Anthropic, rendu public en 2023.",
  },
  {
    id: "bracelet",
    spot: [23, 5],
    image: "holo-band",
    title: "Le bracelet holographique",
    text: "L'informatique du futur : un écran projeté au-dessus du poignet, que tout le monde porte à la place du smartphone.",
  },
];

// Engineering, in the burgundy room
const ENGINEERING = [
  {
    id: "dalle",
    spot: [2, 2],
    image: "concrete-slab",
    title: "Dalle en béton précontraint",
    text: "Des câbles d'acier tendus compriment le béton avant sa mise en charge : il porte plus loin avec moins de matière. Eugène Freyssinet en a fait breveter le principe en 1928.",
  },
  {
    id: "pont",
    spot: [7, 2],
    image: "bridge",
    title: "Pont Jacques Chaban-Delmas",
    text: "Pont levant sur la Garonne, à Bordeaux, inauguré en 2013. Sa travée centrale monte entre quatre pylônes pour laisser passer les grands navires.",
  },
  {
    id: "ascenseur",
    spot: [2, 8],
    image: "moon-elevator",
    title: "L'ascenseur vers la Lune",
    text: "Pièce venue du futur : une cabine grimpe le long d'un câble tendu vers la Lune. Prochain arrêt dans 384 000 km.",
  },
  {
    id: "bras",
    spot: [7, 8],
    image: "bionic-arm",
    title: "Bras robot bionique",
    text: "Il prolonge le geste humain : des capteurs lisent l'activité des muscles, des moteurs exécutent le mouvement.",
  },
  {
    id: "copilot",
    spot: [7, 5],
    image: "copilot-362",
    title: "362",
    text: "31 février 2038, 05h78 (heure officielle selon Microsoft Copilot 362) : une erreur dans le calendrier a causé une panne mondiale de Microslop, l'enterrant définitivement derrière les logiciels libres qui l'avaient anticipé.",
  },
  {
    id: "pnp-resolu",
    spot: [12, 3],
    image: "board-pnp",
    title: "1er janvier 2042",
    text: "On a résolu P=NP, y'a plus la faim dans le monde, y'a plus la guerre, tout le monde s'entend.",
  },
  {
    id: "pnp-deresolu",
    spot: [12, 7],
    image: "board-not-pnp",
    title: "1er janvier 2043",
    text: "Y'a re la guerre dans le monde, y'a re la faim, tout le monde s'entend plus, on a dé-résolu P=NP.",
  },
];

// Easter egg: our schools, in the orange room behind the planks
const SCHOOLS = [
  {
    id: "iut",
    spot: [5, 19],
    image: "logo-iut",
    title: "IUT",
    text: "L'appellation IUT a été abolie pour l'Association des Bureaux Universitaires sécurisés étudiants (ABUSE).",
  },
  {
    id: "ulco",
    spot: [9, 19],
    image: "logo-ulco",
    title: "ULCO",
    text: "Université du Littoral Côte d'Opale. Face à la mer, on y compile contre vents et marées.",
  },
  {
    id: "ensibs",
    spot: [7, 23],
    image: "logo-ensibs",
    title: "ENSIBS",
    text: "L'école d'ingénieurs de l'Université Bretagne Sud. Ici, aucun bug ne résiste à la pluie bretonne.",
  },
];

function exhibit(id, [x, z], image, onRightClick) {
  return { kind: "item", id, x: x + 0.5, z: z + 0.5, image, width: 0.6, height: 0.6, onRightClick };
}

export function loadThings() {
  return [...RELICS, ...HUMANITIES, ...COMPUTING, ...ENGINEERING, ...SCHOOLS].map(
    ({ id, spot, image, ...info }) => exhibit(id, spot, image, info),
  );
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
