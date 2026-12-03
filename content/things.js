export function mobSheet() {
  return {
    idle: ["mobIdle0", "mobIdle1"],
    walk: ["mobIdle0", "mobIdle1"],
    attack: ["mobIdle1"],
    death: ["mobIdle0"],
  };
}

export function loadThings() {
  return [
    { kind: "sprite", x: 1.72, z: 4.2, image: "barrel", width: 0.5, height: 0.7 },
    { kind: "mob", x: 1.28, z: 3.4, yaw: Math.PI, state: "idle", width: 0.55, height: 1 },
  ];
}
