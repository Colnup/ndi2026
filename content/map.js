const WALLS = {
  "#": "canvas",
  M: "canvas",
  P: "plank",
  C: "column",
};

export const BREAKABLE = new Set(["plank"]);

const LEVEL = `
#########################################
#S............#....#....#.....#.........#
#.P##.........#....#.......C............#
#................C....C...........C.....#
#...C.....C.............#.....#......C..#
#..................#....#######.........#
#......C......#....############.........#
#.............###########################
#...C.....C...#.....##.........##########
#...................P..........#........#
#..............................#........#
#.................C...C...C....#..C..C..#
######...######.........................#
#.............#.....................E...#
#.............#.........................#
#...C.....C...#...C...C...C....#..C..C..#
#......C......#................#........#
#.............#................#........#
#.............#................#........#
#####...##########...#######..##...C....#
#.......................................#
#...........C...........C...............#
#.......................................#
####...#########...#############...######
#............#...............#..........#
#............#...............#..........#
#..C....C....#....C.....C....#...C......#
#............#...............#.......C..#
#.....C......#.......P.......#..........#
#............#...............#..........#
#########################################
`
  .trim()
  .split("\n");

function decode(ch) {
  if (WALLS[ch]) {
    const texture = WALLS[ch];
    return { solid: true, kind: "wall", texture, breakable: BREAKABLE.has(texture) };
  }
  if (ch === "S") return { solid: false, kind: "start", texture: null };
  if (ch === "E") return { solid: false, kind: "exit", texture: null };
  if (ch === ".") return { solid: false, kind: "floor", texture: null };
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
