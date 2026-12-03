const WALLS = {
  "#": "canvas",
  M: "canvas",
  P: "plank",
  C: "column",
};

export const BREAKABLE = new Set(["plank"]);

// Rectangles in cells. color is a light multiplier over the wall and column texture.
const ZONES = [
  { x: 0, z: 0, w: 14, h: 9, color: [255, 214, 220] },
  { x: 16, z: 1, w: 13, h: 8, color: [255, 236, 196] },
  { x: 29, z: 1, w: 11, h: 10, color: [226, 214, 245] },
  { x: 2, z: 10, w: 14, h: 8, color: [206, 236, 216] },
  { x: 17, z: 10, w: 11, h: 8, color: [204, 224, 246] },
  { x: 29, z: 13, w: 11, h: 9, color: [255, 226, 204] },
  { x: 3, z: 18, w: 11, h: 8, color: [204, 236, 230] },
  { x: 15, z: 22, w: 15, h: 8, color: [240, 220, 234] },
];

const LEVEL = `
#########################################
#S...........############################
#.P#.........####...........##.........##
#............####...........##.........##
#....C...C..........C............C.....##
#............####.......C...##.........##
#....C...C...####...........##......C..##
#............####...........##.........##
######.##############.########.........##
######.##############.########.........##
######.##############.############.######
###............###.........#######.######
###............###.........#######.######
###...C..............C.....#######.######
###........C...###......C..###.........##
###............###.........###.........##
###............###.........###.........##
########.#############.#######...C.....##
########.#######....................C..##
####.........###.#############.........##
####.........###.#############.........##
####...C.........########################
####......C..###.########################
####......P..###.............############
####.........###...C.........############
################......E......############
################..........C..############
################.............############
################.............############
#########################################
`
  .trim()
  .split("\n");

function decode(ch) {
  if (WALLS[ch]) {
    const texture = WALLS[ch];
    return { solid: true, kind: "wall", texture, breakable: BREAKABLE.has(texture), tint: null };
  }
  if (ch === "S") return { solid: false, kind: "start", texture: null, tint: null };
  if (ch === "E") return { solid: false, kind: "exit", texture: null, tint: null };
  if (ch === ".") return { solid: false, kind: "floor", texture: null, tint: null };
  throw new Error(`Caractère de carte inconnu : ${ch}`);
}

function tintAt(x, z) {
  for (const zone of ZONES) {
    if (x >= zone.x && x < zone.x + zone.w && z >= zone.z && z < zone.z + zone.h) return zone.color;
  }
  return null;
}

export function loadMap(lines = LEVEL) {
  const width = lines[0].length;
  const grid = lines.map((row, z) => {
    if (row.length !== width) {
      throw new Error(`Ligne ${z} : ${row.length} cases, attendu ${width}`);
    }
    return [...row].map((ch) => decode(ch));
  });

  for (let z = 0; z < grid.length; z++) {
    for (let x = 0; x < width; x++) {
      const cell = grid[z][x];
      if (cell.solid && cell.texture) cell.tint = tintAt(x, z);
    }
  }

  let start = null;
  let exit = null;
  for (let z = 0; z < grid.length; z++) {
    for (let x = 0; x < width; x++) {
      if (grid[z][x].kind === "start") start = { x, z };
      if (grid[z][x].kind === "exit") exit = { x, z };
    }
  }
  if (!start || !exit) throw new Error("La carte doit contenir S et E");
  return { grid, width, height: grid.length, start, exit };
}
