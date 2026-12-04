// Wall letters: wallpaper colour of the canvas texture, from the layout drawing.
const WALLPAPERS = {
  M: [136, 0, 21], // dark red
  G: [34, 177, 76], // green
  O: [255, 127, 39], // orange
  A: [127, 127, 127], // grey
  B: [63, 72, 204], // blue
  Y: [255, 201, 14], // yellow, spawn room
  K: [48, 48, 54], // black, lifted so that the texture stays visible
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
MMMMMMMMMMKKKKKGGGGGGGGGGG####################
M........................G####################
M........MKKKKKG.........G####################
M........M#####G.........G####################
M........M#####G.........G####################
M........M#####G.........G####################
M........M#####G.........G####################
M........M#####GGK.KGGGGGG####################
M........M#######K.K##########################
M........KKKKKKKKK.K##########################
M..................K##########################
MMMK.KMMMKKKKKKKKK.K##########################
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
###O.........OA............KKKKKKKKKKKB......B
###O.........OA..............................B
###O.........OA............KKKKKK.KKKKB......B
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
