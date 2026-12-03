export function mobSheet() {
  return {
    idle: ["mobIdle0", "mobIdle1"],
    walk: ["mobIdle0", "mobIdle1"],
    attack: ["mobIdle1"],
    death: ["mobIdle0"],
  };
}

export const NYAN_URL = "https://upload.wikimedia.org/wikipedia/en/e/ed/Nyan_cat_250px_frame.PNG";

export function loadThings() {
  return [
    { kind: "sprite", x: 10.5, z: 13.5, image: "barrel", width: 0.5, height: 0.7 },
    { kind: "mob", x: 34.5, z: 6.5, yaw: Math.PI, state: "idle", width: 0.55, height: 1 },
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
