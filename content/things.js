const NYAN_URL = "https://upload.wikimedia.org/wikipedia/en/e/ed/Nyan_cat_250px_frame.PNG";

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

export function loadThings() {
  return SPOTS.map(([x, z], index) => ({
    kind: "item",
    id: `item-${index + 1}`,
    x: x + 0.5,
    z: z + 0.5,
    image: "nyan",
    width: 0.85,
    height: 0.62,
    onRightClick: {
      title: `Nyan Cat ${index + 1}`,
      text: "Objet provisoire, à remplacer.",
      image: NYAN_URL,
    },
  }));
}
