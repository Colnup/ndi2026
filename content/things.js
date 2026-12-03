export const NYAN_URL = "https://upload.wikimedia.org/wikipedia/en/e/ed/Nyan_cat_250px_frame.PNG";

export function loadThings() {
  return [
    { kind: "sprite", x: 10.5, z: 13.5, image: "barrel", width: 0.5, height: 0.7 },
    {
      kind: "item",
      id: "nyan",
      x: 7.5,
      z: 5.5,
      image: "nyan",
      width: 0.85,
      height: 0.62,
      onRightClick: {
        title: "Nyan Cat",
        text: "Un chat-pop-tart file dans l’espace et laisse une traînée arc-en-ciel. Image de test chargée depuis internet.",
        image: NYAN_URL,
      },
    },
  ];
}
