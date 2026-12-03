const WALLS = {
  "#": "stone",
  B: "brick",
  M: "moss",
  D: "door",
};

const LEVEL = `
#########################
#S......#...............#
#.B###..#.########.####.#
#.M.....#.#......#.#..#.#
#.D.#####.#.####.#.#..#.#
#.B.....#.#.#....#.#..#.#
#.M###..#.#.#.####.#..#.#
#.#.....#...#......#..#.#
#.#.#########.######..#.#
#.#.#.......#.#.......#.#
#.#.#.#####.#.#.#####.#.#
#...#.#...#.#...#...#...#
###.#.#.#.#.###.#.#.###.#
#...#...#.#.....#.#.....#
#.#####.#.#######.#####.#
#.....#.#.............#.#
#####.#.#############.#.#
#.....#...............#.#
#.#####.###########.###.#
#.......#.........#....E#
#########################
`
  .trim()
  .split("\n");

function decode(ch) {
  if (WALLS[ch]) return { solid: true, kind: "wall", texture: WALLS[ch] };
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
