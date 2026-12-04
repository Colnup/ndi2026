// Sprite names are the file names in assets/, without the size suffix
const EXHIBITS = [
  ["golden-goblet", "Calice"],
  ["longsword", "Épée"],
  ["nyan-cat", "Nyan Cat"],
  ["red-gift-box-with-gold-bow", "Cadeau"],
  ["tiktok", "TikTok"],
  ["wooden-treasure-chest", "Coffre"],
];

// Map cells [x, z] of the red dots in the layout drawing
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
  [40, 19],
  [20, 21],
  [43, 22],
  [5, 23],
  [9, 23],
  [16, 23],
  [25, 24],
  [41, 24],
];

// Exhibits repeat over the spots until each one gets its final object
export function loadThings() {
  return SPOTS.map(([x, z], index) => {
    const [image, title] = EXHIBITS[index % EXHIBITS.length];
    return {
      kind: "item",
      id: `item-${index + 1}`,
      x: x + 0.5,
      z: z + 0.5,
      image,
      width: 0.6,
      height: 0.6,
      onRightClick: { title, text: "Description provisoire." },
    };
  });
}
