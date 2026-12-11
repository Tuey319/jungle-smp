import { World, rand, type Block } from "./voxel.ts";

// One small world per chapter. Ground is z 0; the viewer looks from high x, high y.
const N = 14;
const CONCRETE: Block[] = ["red", "orange", "yellow", "green", "blue", "purple"];

const land = (b: Block, under: Block = "dirt") =>
  new World().box(0, 0, -1, N, N, 1, under).box(0, 0, 0, N, N, 1, b);

export const scenes = {
  // Two boys, two computers, a football, grey air outside.
  bangkok() {
    const w = new World().box(0, 0, 0, 11, 11, 1, "oak");
    w.box(0, 0, 1, 11, 1, 6, "sandstone").box(0, 0, 1, 1, 11, 6, "sandstone");
    w.box(3, 0, 3, 5, 1, 3, "glass").box(0, 4, 3, 1, 4, 3, "glass");
    for (const x of [2, 6]) {
      w.box(x, 2, 1, 3, 1, 1, "spruce").box(x, 2, 2, 3, 1, 1, "spruce");
      w.box(x, 2, 3, 3, 1, 2, "black");
      w.set(x + 1, 2, 3, "screen").set(x + 1, 2, 4, "screen");
      w.set(x + 1, 5, 1, "red").set(x + 1, 6, 1, "red").set(x + 1, 6, 2, "red");
    }
    w.box(3, 8, 1, 5, 2, 1, "blue").set(9, 8, 1, "white");
    return w;
  },
  // The storm closes round the golden rifle that nearly ended a friendship.
  storm() {
    const w = land("grass");
    w.tree(3, 4, 1, 4).tree(10, 3, 1, 3).house(5, 2, 1, 4, 3, 3, "oak", "redBrick");
    w.box(6, 9, 1, 3, 3, 1, "cobble").set(7, 10, 2, "gold");
    w.box(0, 0, 1, N, 1, 8, "storm").box(0, 1, 1, 1, N - 1, 8, "storm");
    return w;
  },
  // Tuey's election hall: podium, long table, a seat for everyone.
  hall() {
    const w = new World().box(0, 0, 0, N, N, 1, "quartz");
    w.box(0, 0, 1, N, 1, 7, "brick").box(0, 0, 1, 1, N, 7, "brick");
    for (let i = 2; i < N; i += 3) {
      w.box(i, 0, 3, 1, 1, 4, "yellow").box(0, i, 3, 1, 1, 4, "blue");
    }
    w.box(2, 1, 1, 10, 3, 1, "redBrick").box(6, 2, 2, 2, 1, 2, "darkOak").set(6, 2, 4, "lamp");
    for (let x = 2; x < 12; x += 2) for (const y of [6, 8, 10, 12]) w.set(x, y, 1, "spruce");
    return w;
  },
  // The village beyond the wooded hills, with Alex's long wall.
  village() {
    const w = land("grass");
    w.box(0, 0, 1, 6, 4, 2, "grass").box(0, 0, 3, 3, 3, 1, "grass");
    w.spruce(1, 1, 4, 6).spruce(4, 2, 3, 5).spruce(1, 6, 1, 6).spruce(12, 1, 1, 6);
    w.house(7, 3, 1, 4, 4, 3, "oak", "spruce").house(3, 8, 1, 3, 4, 2, "cobble", "spruce");
    w.box(8, 9, 0, 5, 4, 1, "farmland");
    for (let x = 8; x < 13; x++) for (const y of [9, 11]) w.set(x, y, 1, "wheat");
    for (let i = 0; i < N; i++) w.set(13, i, 1, "cobble").set(13, i, 2, i % 2 ? "cobble" : "brick");
    w.clear(13, 6, 1, 1, 2, 2);
    return w;
  },
  // Clintopia on the beach, after Hyper.
  clintopia() {
    const w = land("sand", "sandstone").box(0, 10, 0, N, 4, 1, "water");
    for (let x = 1; x < 13; x++) w.box(x, 1, 1, 1, 1, Math.ceil(rand(x, 4) * 5), "cobble");
    for (let y = 2; y < 9; y++) w.box(1, y, 1, 1, 1, Math.ceil(rand(y, 9) * 4), "cobble");
    w.box(4, 3, 1, 4, 3, 3, "oak").clear(6, 4, 2, 2, 2, 2).clear(4, 5, 3, 2, 1, 1);
    w.set(6, 4, 2, "fire").set(4, 3, 4, "fire").set(5, 3, 4, "fire").set(3, 1, 5, "fire");
    w.box(10, 4, 1, 2, 2, 1, "spruce").set(10, 4, 2, "fire").set(9, 7, 1, "cobble");
    w.box(6, 7, 1, 2, 7, 1, "spruce").clear(7, 10, 1, 1, 2, 1);
    return w;
  },
  // Pao and Nut's double-stemmed tree house, with an unreasonable number of lamps.
  treehouse() {
    const w = land("grass");
    w.box(4, 4, 1, 1, 1, 10, "log").box(8, 5, 1, 1, 1, 10, "log");
    w.box(3, 3, 5, 7, 5, 1, "spruce").box(5, 4, 6, 3, 3, 2, "oak").set(7, 5, 6, "lamp").set(6, 6, 7, "lamp");
    w.tree(4, 4, 9, 2, "leaves", 3).tree(8, 5, 9, 2, "leaves", 3);
    for (const [x, y] of [[3, 7], [5, 7], [7, 7], [9, 7], [9, 5], [9, 3]]) w.set(x, y, 4, "lamp");
    w.box(9, 8, 1, 1, 1, 5, "jungleWood");
    w.box(1, 9, 0, 5, 4, 1, "farmland");
    for (let x = 1; x < 6; x++) for (const y of [9, 11]) w.set(x, y, 1, "wheat");
    w.house(10, 10, 1, 3, 3, 2, "quartz", "darkOak");
    return w;
  },
  // Quartz fortress on one side of the ice, Hyper's obsidian on the other.
  glacier() {
    const w = new World().box(0, 0, -1, N, N, 1, "packedIce").box(0, 0, 0, N, N, 1, "snow");
    w.box(0, 8, 0, N, 2, 1, "ice").box(7, 0, 0, 2, 8, 1, "ice");
    w.box(0, 0, 1, 6, 6, 3, "packedIce").box(1, 1, 4, 4, 4, 5, "quartz");
    for (const [x, y] of [[1, 1], [4, 1], [1, 4], [4, 4]]) w.box(x, y, 9, 1, 1, 2, "quartz");
    w.set(4, 2, 6, "lamp").set(2, 4, 6, "lamp");
    w.box(10, 10, 1, 4, 4, 4, "obsidian").clear(11, 11, 4, 2, 2, 1);
    w.set(13, 11, 2, "fire").set(11, 13, 2, "fire").set(10, 10, 5, "obsidian").set(13, 10, 5, "obsidian").set(10, 13, 5, "obsidian").set(13, 13, 5, "obsidian");
    return w;
  },
  // Mainland at first light: an oak house, a dock, torches on the hill.
  mainland() {
    const w = land("grass").box(0, 9, 0, N, 5, 1, "water").box(0, 8, 0, N, 1, 1, "sand");
    w.box(0, 0, 1, 6, 6, 1, "grass").box(0, 0, 2, 4, 4, 1, "grass").box(0, 0, 3, 2, 3, 1, "grass");
    w.box(1, 1, 4, 1, 1, 1, "spruce").set(1, 1, 5, "lamp").box(3, 3, 3, 1, 1, 1, "spruce").set(3, 3, 4, "lamp");
    w.house(8, 2, 1, 4, 4, 3, "oak", "darkOak").tree(6, 6, 1, 3);
    w.box(9, 7, 1, 2, 7, 1, "spruce").box(7, 12, 1, 3, 2, 1, "spruce").set(7, 13, 2, "lamp");
    w.box(2, 11, 0, 2, 2, 1, "glass").box(1, 7, 1, 3, 1, 1, "wheat");
    return w;
  },
  // Bright concrete letters on the hill and a palace offshore.
  richville() {
    const w = land("grass").box(0, 9, 0, N, 5, 1, "water");
    w.box(0, 0, 1, N, 3, 2, "grass").box(0, 0, 3, N, 2, 1, "grass");
    // An R, three blocks wide, then the rest of the sign as coloured uprights.
    const R = ["110", "101", "110", "101", "101"];
    R.forEach((row, k) => [...row].forEach((on, i) => on === "1" && w.set(1 + i, 1, 8 - k, "red")));
    CONCRETE.slice(1).forEach((c, i) => w.box(5 + i * 2 - (i > 3 ? 1 : 0), 1, 4, 1, 1, 5, c));
    w.box(6, 3, 0, 2, 6, 1, "oak").house(2, 4, 1, 3, 3, 2, "sandstone", "redBrick").house(10, 4, 1, 3, 3, 3, "white", "blue");
    w.box(6, 9, 1, 2, 2, 1, "oak").box(4, 11, 1, 6, 3, 2, "quartz").box(5, 11, 3, 4, 2, 2, "quartz").box(6, 11, 5, 2, 1, 2, "gold");
    w.set(9, 12, 2, "lamp").set(6, 13, 2, "lamp");
    return w;
  },
  // The cape between two lakes, two great trees, one melon.
  jungle() {
    const w = land("jungleGrass").box(0, 9, 0, 5, 5, 1, "water").box(10, 4, 0, 4, 10, 1, "water");
    w.box(2, 2, 1, 2, 2, 9, "log").box(8, 1, 1, 2, 2, 7, "log");
    for (const [cx, cy, cz, r] of [[3, 3, 10, 4], [9, 2, 8, 3]])
      for (let i = -r; i <= r; i++)
        for (let j = -r; j <= r; j++)
          for (let k = 0; k <= 2; k++)
            if (Math.hypot(i, j) + k * 1.1 < r + rand(i, j, k) * 0.7 && cx + i > -2 && cy + j > -2)
              w.set(cx + i, cy + j, cz + k, "jungleLeaves");
    w.box(4, 3, 3, 1, 1, 5, "jungleLeaves").box(3, 4, 5, 1, 1, 4, "jungleLeaves").box(10, 2, 4, 1, 1, 3, "jungleLeaves");
    w.set(7, 6, 1, "melon").house(6, 8, 1, 3, 3, 2, "jungleWood", "darkOak").set(5, 12, 1, "lamp").set(9, 12, 1, "lamp");
    w.set(1, 6, 1, "jungleLeaves").set(2, 7, 1, "jungleLeaves").set(6, 4, 1, "jungleLeaves");
    return w;
  },
  // Utopia and Elandia on two shores, and what is left of the neutral ground between them.
  utopia() {
    const w = land("jungleGrass").box(0, 5, 0, N, 4, 1, "water");
    w.box(0, 0, 1, N, 1, 3, "brick");
    for (let x = 0; x < N; x += 2) w.set(x, 0, 4, "brick");
    w.house(1, 1, 1, 4, 3, 5, "spruce", "copper").house(6, 1, 1, 3, 3, 3, "spruce", "copper").box(11, 2, 1, 1, 1, 7, "darkOak").box(11, 3, 6, 1, 2, 2, "blue");
    w.box(4, 5, 0, 6, 4, 1, "sand").box(5, 6, 1, 2, 2, 2, "oak").clear(6, 7, 2).set(5, 7, 3, "fire").set(8, 6, 0, "obsidian").set(8, 7, 0, "lava").set(9, 5, 1, "cobble").set(7, 8, 1, "cobble");
    w.house(9, 10, 1, 3, 3, 2, "jungleWood", "red").box(13, 10, 1, 1, 1, 5, "darkOak").box(13, 11, 4, 1, 2, 2, "red");
    w.tree(2, 11, 1, 5, "jungleLeaves", 2).set(5, 12, 1, "melon").set(6, 11, 1, "lamp");
    return w;
  },
  // Cafaria's inauguration stage above the replanted fields.
  cafaria() {
    const w = land("jungleGrass");
    w.box(0, 0, 1, N, 5, 2, "stone").box(0, 0, 3, 9, 3, 1, "marble");
    for (let x = 0; x < 9; x += 2) w.box(x, 2, 4, 1, 1, 4, "marble");
    w.box(0, 0, 8, 9, 3, 1, "marble").box(1, 0, 9, 7, 2, 1, "gold");
    w.box(9, 5, 1, 3, 2, 1, "stone");
    w.box(9, 2, 3, 4, 3, 1, "redBrick").box(10, 4, 4, 2, 1, 1, "darkOak").set(10, 4, 5, "lamp");
    w.box(12, 1, 3, 1, 1, 5, "spruce").box(12, 2, 6, 1, 2, 2, "yellow");
    for (let y = 7; y < 13; y++)
      for (let x = 1; x < 13; x++)
        if (y === 9) w.set(x, y, 0, "water");
        else if (x !== 7) w.set(x, y, 0, "farmland").set(x, y, 1, rand(x, y) > 0.25 ? "wheat" : "jungleLeaves");
    return w;
  },
  // Stormslanding as the towers come down.
  stormslanding() {
    const w = land("stone", "stone").box(0, 11, 0, N, 3, 1, "water");
    w.box(1, 1, 1, 3, 3, 11, "brick");
    for (const z of [3, 5, 7, 9]) w.set(3, 2, z, "lamp").set(2, 3, z, "glass");
    // A second tower, sheared and sliding sideways as it falls.
    for (let k = 0; k < 9; k++) w.box(7 + Math.floor(k / 2), 2, 1 + k, 3, 3, 1, k % 3 === 1 ? "glass" : "brick");
    w.clear(8, 2, 4, 2, 3, 1).set(8, 3, 4, "fire");
    w.box(0, 6, 0, N, 1, 1, "lava").box(5, 7, 0, 1, 4, 1, "lava");
    for (let i = 0; i < 16; i++) w.set(1 + Math.floor(rand(i, 1) * 12), 7 + Math.floor(rand(i, 2) * 4), 1, i % 4 ? "cobble" : "glass");
    w.box(2, 8, 1, 2, 2, 2, "oak").set(3, 9, 3, "fire");
    return w;
  },
  // The white capital at its height, with the crater that followed at its feet.
  capital() {
    const w = land("jungleGrass", "stone").box(0, 0, -3, N, N, 2, "stone");
    w.box(0, 0, 1, 11, 7, 1, "marble").box(1, 0, 2, 9, 5, 4, "marble");
    for (let x = 1; x < 10; x += 2) w.box(x, 5, 2, 1, 1, 3, "quartz");
    w.box(1, 5, 5, 9, 1, 1, "marble").box(3, 1, 6, 5, 4, 1, "quartz").box(3, 1, 7, 5, 4, 1, "gold").box(4, 1, 8, 3, 3, 1, "gold").set(5, 2, 9, "gold").set(5, 2, 10, "gold");
    w.set(9, 2, 4, "lamp");
    for (let x = 4; x < N; x++)
      for (let y = 7; y < N; y++) {
        const d = Math.hypot(x - 10, y - 11);
        if (d < 4.2) w.clear(x, y, 0);
        if (d < 3.4) w.clear(x, y, -1);
        if (d < 2.2) w.clear(x, y, -2).set(x, y, -3, d < 1.2 ? "lava" : "obsidian");
      }
    w.tree(2, 10, 1, 3, "jungleLeaves").box(12, 1, 1, 1, 1, 5, "spruce").box(12, 2, 4, 1, 2, 2, "yellow");
    return w;
  },
  // SnowSkull: Kiri's house on an iceberg, the farm, the cliff.
  snowskull() {
    const w = new World().box(0, 0, 0, N, N, 1, "water").box(0, 0, 0, N, 6, 1, "snow");
    w.box(0, 0, 1, 5, 4, 3, "packedIce").box(0, 0, 4, 4, 3, 2, "snow").box(0, 0, 6, 2, 2, 2, "snow");
    w.spruce(7, 1, 1, 6).spruce(12, 2, 1, 5).spruce(5, 4, 1, 4);
    w.house(9, 2, 1, 2, 3, 2, "spruce", "snow");
    w.box(5, 8, 0, 6, 5, 1, "packedIce").box(6, 8, 1, 5, 4, 1, "packedIce").box(6, 8, 2, 4, 4, 1, "snow");
    w.house(7, 9, 3, 3, 3, 2, "spruce", "darkOak").set(7, 9, 7, "fire").set(6, 8, 3, "snow");
    w.box(1, 10, 0, 2, 2, 1, "ice").box(12, 11, 0, 2, 2, 1, "ice").box(2, 6, 0, 1, 3, 1, "packedIce");
    return w;
  },
  // Alexandria's lighthouse and columns across the Nile from Las Nevadas.
  alexandria() {
    const w = land("sand", "sandstone").box(0, 7, 0, N, 3, 1, "water");
    w.box(1, 1, 1, 4, 4, 2, "sandstone").box(2, 2, 3, 2, 2, 7, "marble").box(1, 1, 10, 4, 4, 1, "sandstone").box(2, 2, 11, 2, 2, 1, "lamp").box(2, 2, 12, 2, 2, 1, "gold");
    for (let x = 6; x < 13; x += 2) w.box(x, 1, 1, 1, 1, 5, "marble").box(x, 4, 1, 1, 1, 5, "marble");
    w.box(6, 1, 6, 7, 4, 1, "sandstone").box(7, 2, 7, 5, 2, 1, "copper");
    w.box(9, 5, 0, 1, 7, 1, "oak");
    w.box(1, 11, 1, 5, 2, 3, "black").set(2, 12, 2, "screen").set(4, 12, 2, "poppy").box(1, 11, 4, 5, 2, 1, "purple").set(5, 11, 2, "lamp").set(3, 12, 5, "lamp");
    w.tree(11, 11, 1, 4, "jungleLeaves", 1);
    return w;
  },
  // The wheel's four kingdoms, with the fifth in the middle.
  kingdoms() {
    const w = new World().box(0, 0, -1, N, N, 1, "stone");
    const q = (x: number, y: number, b: Block) => w.box(x, y, 0, 7, 7, 1, b);
    q(0, 0, "snow"); q(7, 0, "jungleGrass"); q(0, 7, "water"); q(7, 7, "sand");
    w.spruce(1, 1, 1, 7).spruce(4, 1, 1, 5).spruce(1, 4, 1, 5);
    w.tree(9, 1, 1, 6, "jungleLeaves", 2).tree(12, 3, 1, 4, "jungleLeaves", 1);
    w.box(1, 10, 0, 3, 3, 1, "copper").box(1, 10, 1, 3, 3, 1, "glass").box(2, 11, 2, 1, 1, 1, "copper");
    for (let k = 0; k < 3; k++) w.box(9 + k, 9 + k, 1 + k, 5 - 2 * k, 5 - 2 * k, 1, "sandstone");
    w.box(5, 5, 0, 4, 4, 2, "quartz").box(6, 6, 2, 2, 2, 1, "gold").set(6, 6, 3, "lamp");
    return w;
  },
  // TochiKaze's stilts, the purple glass shell, and one poppy.
  stardust() {
    const w = land("grass").box(5, 5, 0, 9, 9, 1, "water");
    for (let i = -4; i <= 4; i++)
      for (let k = 0; k <= 8; k++) {
        const r = Math.hypot(i, k - 3.5);
        if (r > 4.4) continue;
        // A ring of frame, a spiral arm, and glass between.
        const arm = Math.abs(((Math.atan2(k - 3.5, i) / (2 * Math.PI) + 1) % 1) * 4.4 - r) < 0.75;
        for (const y of [1, 2]) w.set(4 + i, y, 1 + k, r > 3.6 || arm ? "quartz" : "purpleGlass");
      }
    w.set(4, 2, 4, "lamp");
    for (const [x, y] of [[7, 7], [10, 7], [8, 11]]) {
      for (const [i, j] of [[0, 0], [2, 0], [0, 2], [2, 2]]) w.box(x + i, y + j, 0, 1, 1, 3, "log");
      w.box(x, y, 3, 3, 3, 1, "spruce").box(x, y, 4, 3, 3, 1, "oak").set(x + 2, y + 1, 4, "lamp").set(x + 1, y + 2, 4, "lamp").box(x, y, 5, 3, 3, 1, "darkOak");
    }
    w.box(3, 8, 1, 4, 1, 1, "spruce").box(1, 11, 1, 2, 1, 2, "stone").set(2, 12, 1, "poppy");
    return w;
  },
  // The bridge over the Melokang: wooded cliff on one bank, farms on the other.
  melokang() {
    const w = land("grass").box(0, 5, 0, N, 4, 1, "water");
    w.box(0, 0, 1, N, 4, 2, "stone").box(0, 0, 3, N, 4, 1, "grass").box(0, 4, 1, 4, 1, 2, "stone");
    w.tree(2, 1, 4, 4).tree(11, 1, 4, 5).spruce(5, 1, 4, 6).house(8, 0, 4, 2, 3, 2, "jungleWood", "darkOak");
    w.box(6, 4, 3, 2, 1, 1, "oak").box(6, 4, 1, 2, 1, 2, "log");
    w.box(6, 5, 3, 2, 2, 1, "oak").box(6, 7, 2, 2, 2, 1, "oak").box(6, 9, 1, 2, 1, 1, "oak");
    w.box(6, 6, 0, 1, 1, 3, "log").box(7, 8, 0, 1, 1, 2, "log").set(7, 5, 4, "lamp").set(7, 8, 3, "lamp");
    w.house(1, 10, 1, 3, 3, 2, "oak", "redBrick").box(9, 10, 0, 5, 4, 1, "farmland");
    for (let x = 9; x < 14; x++) for (const y of [10, 12]) w.set(x, y, 1, "wheat");
    w.set(5, 12, 1, "pumpkin");
    return w;
  },
};

export type SceneId = keyof typeof scenes;
