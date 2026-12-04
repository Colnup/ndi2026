// Wall letters: wallpaper colour of the canvas texture, from the layout drawing.
const WALLPAPERS = {
  M: [138, 84, 90], // muted burgundy
  G: [116, 150, 124], // sage
  O: [184, 134, 104], // terracotta
  A: [148, 143, 136], // warm grey
  B: [108, 126, 156], // slate blue
  Y: [196, 172, 116], // ochre, spawn room
  K: [78, 76, 86], // charcoal corridors
};

// "#" is the unused space outside the rooms.
const WALLS = {
  "#": "canvas",
  P: "plank",
  C: "column",
  ...Object.fromEntries(Object.keys(WALLPAPERS).map((letter) => [letter, "canvas"])),
};

const BREAKABLE = new Set(["plank"]);

const LEVEL = `
MMMMMMMMMMMMMMMGGGGGGGGGGG####################
M........................G####################
M.............MG.........G####################
M.............MG.........G####################
M.............MG.........G####################
M.............MG.........G####################
M.............MG.........G####################
M.............MGGG.GGGGGGG####################
M.............M##K.K##########################
M.............MKKK.K##########################
M..................K##########################
MMMMPMMMMMMMMMMKKK.K##########################
###K.K###########K.K##########################
###K.K###########K.K##########################
###K.K###########K.K##########################
###K.K###########K.K##########################
###O.OOOOOOOOOAAAA.AAAAAAAAA##########BBBBBBBB
###O.........OA............A##########B......B
###O.........OA............A##########B......B
###O.........OA............A##########B......B
###O.........OA............A##########B......B
###O.........OA............A##########B......B
###O.........OA............AKKKKKKKKKKB......B
###O.........OA..............................B
###O.........OA............AKKKKK.KKKKB......B
###O.........OA............A####K.K###B......B
###OOOOOOOOOOOAAAAAAAAAAAAAA####K.K###BBBBBBBB
################################K.K###########
################################K.K###########
################################Y.Y###########
################################YSY###########
################################YYY###########
`
  .trim()
  .split("\n");

function decode(ch) {
  if (WALLS[ch]) {
    const texture = WALLS[ch];
    return { solid: true, texture, breakable: BREAKABLE.has(texture), tint: WALLPAPERS[ch] ?? null };
  }
  if (ch === "S") return { solid: false, kind: "start" };
  if (ch === ".") return { solid: false };
  throw new Error(`Caractère de carte inconnu : ${ch}`);
}

export function loadMap(lines = LEVEL) {
  const width = lines[0].length;
  const grid = lines.map((row, z) => {
    if (row.length !== width) {
      throw new Error(`Ligne ${z} : ${row.length} cases, attendu ${width}`);
    }
    return [...row].map((ch) => decode(ch));
  });

  let start = null;
  for (let z = 0; z < grid.length; z++) {
    for (let x = 0; x < width; x++) {
      if (grid[z][x].kind === "start") start = { x, z };
    }
  }
  if (!start) throw new Error("La carte doit contenir S");
  return { grid, width, height: grid.length, start };
}
