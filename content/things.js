// Cells are map [x, z]. Image names are the files in assets/, without the size suffix

// Temporary exhibition "reliques d'internet", in the blue room
const RELICS = [
  {
    id: "chuck-depart",
    spot: [40, 17],
    image: "cowboy-hat",
    title: "19 mars 2026",
    text: "Chuck Norris est parti combattre la mort. Paix à son âme. La mort bien sûr.",
  },
  {
    id: "chuck-retour",
    spot: [42, 17],
    image: "cowboy-boot",
    title: "19 mars 2027",
    text: "Chuck Norris a fini son combat combattre la mort et est revenu parmi nous. Enfin, il l'a fini dès le premier jour. Il a simplement pris 364 jours de vacances juste après.",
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
    title: "2011 · Nyan Cat",
    text: "Un symbole des débuts d'internet : un chat au corps de biscuit qui file dans l'espace en laissant un arc-en-ciel. GIF de Christopher Torres, mis en musique sur YouTube en avril 2011.",
    link: { label: "Voir sur YouTube", url: "https://www.youtube.com/watch?v=2yJgwwDcgV8" },
  },
  {
    id: "trollface",
    spot: [42, 25],
    image: "trollface",
    title: "2008 · La trollface originale",
    text: "Dessinée sous Paint en septembre 2008 par Carlos Ramirez (Whynne) pour une BD qui moquait l'inutilité du trolling. Elle est devenue le visage des trolls. Bien joué.",
    link: { label: "Son histoire (Wikipédia, en anglais)", url: "https://en.wikipedia.org/wiki/Trollface" },
  },
];

// "Humanités", in the grey room
const HUMANITIES = [
  {
    id: "toupie",
    spot: [17, 19],
    image: "spinning-top",
    title: "2010 · La toupie d'Inception",
    text: "Le totem de Cobb dans le film de Christopher Nolan (2010). Tant qu'elle tourne sans tomber, vous rêvez encore.",
  },
  {
    id: "casque",
    spot: [23, 19],
    image: "vinyl",
    title: "2013 · Vinyle Get Lucky",
    text: "Le tube de Daft Punk avec Pharrell Williams et Nile Rodgers.\nAlbum : Random Access Memories (RAM), 2013.",
  },
  {
    id: "buste",
    spot: [17, 23],
    image: "marble-bust",
    title: "Années 2040 · Buste de Rémi Synave",
    text: "Marbre. Il célèbre l'avènement d'un grand philosophe : dans les années 2040, au soir de sa vie, Rémi Synave livra une pensée qui fit école.",
  },
  {
    id: "sabre",
    spot: [23, 23],
    image: "lightsabers",
    title: "2044 · Sabres laser",
    text: "Tiré de « Star Wars 14 : Le retour de Palpatine 2 ; il était toujours pas mort ».",
  },
];

// "Le monde de l'informatique", in the green room
const COMPUTING = [
  {
    id: "iphone",
    spot: [17, 2],
    image: "apple-logo",
    title: "2007 · L'iPhone",
    text: "«An Ipod, a phone, an internet comunicator. An IPOD, a PHONE, an INTERNET COMUNICATOR» - speech légendaire de Steeve Jobs.\n\nPremier smartphone, appareil qui changea la face du monde.",
  },
  {
    id: "bitcoin",
    spot: [23, 2],
    image: "bitcoin",
    title: "2009 · Pièce Bitcoin",
    text: "Monnaie numérique décrite en 2008 sous le pseudonyme Satoshi Nakamoto. A ce jour, nous ne savons toujours pas qui était la personne derrière ce pseudo.",
  },
  {
    id: "claude",
    spot: [20, 5],
    image: "claude-logo",
    title: "2023 · Claude",
    text: "L'«ami» se cachant derrière de nombreux rendus...\nEnfin bref...",
  },
  {
    id: "bracelet",
    spot: [23, 5],
    image: "holo-band",
    title: "2034 · Le bracelet holographique",
    text: "L'année où le dernier smartphone est resté dans un tiroir : un écran projeté au-dessus du poignet, que tout le monde porte désormais.",
  },
];

// Engineering, in the burgundy room
const ENGINEERING = [
  {
    id: "dalle",
    spot: [2, 2],
    image: "concrete-slab",
    title: "2015 · Le béton qui se répare tout seul",
    text: "À Delft, Henk Jonkers intègre au béton des bactéries qui rebouchent les fissures. Un certain M. Marrec en serait encore jaloux",
  },
  {
    id: "pont",
    spot: [7, 2],
    image: "bridge",
    title: "2013 · Pont Jacques Chaban-Delmas",
    text: "Pont levant sur la Garonne, à Bordeaux, inauguré en 2013. Il se soulève aussi facilement que je soulève... le trophée de la NDI 2026 bien sûr.",
  },
  {
    id: "ascenseur",
    spot: [2, 8],
    image: "moon-elevator",
    title: "2045 · L'ascenseur vers la Lune",
    text: "Première cabine de passagers : elle grimpe le long d'un câble tendu vers la Lune. Prochain arrêt dans 384 000 km.",
  },
  {
    id: "bras",
    spot: [7, 8],
    image: "bionic-arm",
    title: "2036 · Le bras bionique DEKA-FAYINN",
    text: "Le bras du futur : relié aux nerfs, il obéit à la pensée et anticipe même les besoins. Mais j'avoue que j'aime pas trop le déca.",
  },
  {
    id: "copilot",
    spot: [7, 5],
    image: "copilot-362",
    float: 0.24, // raised above its pedestal
    title: "2038 · 362",
    text: "31 février 2038, 05h78 (heure officielle selon Microsoft Copilot 362) : une erreur dans le calendrier a causé une panne mondiale de Microslop, l'enterrant définitivement derrière les logiciels libres qui l'avaient anticipé.",
  },
  {
    id: "pnp-resolu",
    spot: [12, 5],
    image: "board-pnp",
    title: "1er janvier 2042",
    text: "La réponse à presque tout nous est parvenue : on a résolu P=NP, y'a plus la faim dans le monde, y'a plus la guerre, tout le monde s'entend.",
  },
  {
    id: "pnp-deresolu",
    spot: [12, 6],
    image: "board-not-pnp",
    title: "1er janvier 2043",
    text: "La réponse à preque tout est repartie : y'a re la guerre dans le monde, y'a re la faim, tout le monde s'entend plus, on a dé-résolu P=NP.",
  },
];

// Easter egg: our schools, in the orange room behind the planks
const SCHOOLS = [
  {
    id: "iut",
    spot: [5, 19],
    image: "logo-iut",
    title: "IUT",
    text: "En 2029, l'appellation IUT a été abolie pour l'Association des Bureaux Universitaires Sécurisés Étudiants (ABUSE).",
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

function exhibit(id, [x, z], image, float, onRightClick) {
  return { kind: "item", id, x: x + 0.5, z: z + 0.5, image, float, width: 0.6, height: 0.6, onRightClick };
}

export function loadThings() {
  return [...RELICS, ...HUMANITIES, ...COMPUTING, ...ENGINEERING, ...SCHOOLS].map(
    ({ id, spot, image, float, ...info }) => exhibit(id, spot, image, float, info),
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
