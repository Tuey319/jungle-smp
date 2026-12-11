// A tiny isometric block renderer. Every texture is generated here, so the site
// ships no Mojang artwork.

type Pattern = "noise" | "planks" | "bricks" | "log" | "leaves" | "smooth";
type BlockDef = { c: string; p?: Pattern; top?: string; alpha?: number; glow?: boolean };

export const BLOCKS = {
  grass: { c: "#7a5638", top: "#6aa544" },
  jungleGrass: { c: "#6b4a2f", top: "#3f9a35" },
  snowGrass: { c: "#8a6a4c", top: "#f1f6fb" },
  dirt: { c: "#7a5638" },
  farmland: { c: "#5b3d26", p: "planks" },
  wheat: { c: "#d9b545", p: "leaves" },
  sand: { c: "#e2d09a" },
  sandstone: { c: "#d8c388", p: "bricks" },
  stone: { c: "#8b8d90" },
  cobble: { c: "#77797c", p: "leaves" },
  brick: { c: "#8c8e92", p: "bricks" },
  redBrick: { c: "#a2543f", p: "bricks" },
  obsidian: { c: "#241a36" },
  oak: { c: "#b48a52", p: "planks" },
  spruce: { c: "#76532f", p: "planks" },
  jungleWood: { c: "#b5805a", p: "planks" },
  darkOak: { c: "#4a3019", p: "planks" },
  log: { c: "#5f4527", p: "log", top: "#b0905c" },
  leaves: { c: "#4c8a34", p: "leaves" },
  jungleLeaves: { c: "#2f7d27", p: "leaves" },
  spruceLeaves: { c: "#2f5a3c", p: "leaves" },
  snow: { c: "#eef4fa" },
  ice: { c: "#9cc4f2", alpha: 0.85 },
  packedIce: { c: "#86aee6" },
  water: { c: "#3d74d1", alpha: 0.8 },
  storm: { c: "#7c45c9", alpha: 0.45, p: "smooth" },
  quartz: { c: "#ece6dc", p: "smooth" },
  marble: { c: "#f5f1e6", p: "bricks" },
  gold: { c: "#f2c230" },
  copper: { c: "#5fa58c", p: "bricks" },
  glass: { c: "#cfe9f5", alpha: 0.5, p: "smooth" },
  purpleGlass: { c: "#a45be0", alpha: 0.72, p: "smooth" },
  lamp: { c: "#ffd27a", glow: true, p: "smooth" },
  screen: { c: "#7fe0ff", glow: true, p: "smooth" },
  fire: { c: "#ff8a2a", glow: true },
  lava: { c: "#f2641b", glow: true },
  red: { c: "#c2352d", p: "smooth" },
  orange: { c: "#e87a1d", p: "smooth" },
  yellow: { c: "#f3c52c", p: "smooth" },
  green: { c: "#5fa92b", p: "smooth" },
  blue: { c: "#3552b5", p: "smooth" },
  purple: { c: "#7a33b0", p: "smooth" },
  white: { c: "#f3f5f6", p: "smooth" },
  black: { c: "#1d1f24", p: "smooth" },
  melon: { c: "#79a82e", p: "log" },
  pumpkin: { c: "#dd7d1c", p: "log" },
  poppy: { c: "#d8322a", p: "smooth" },
} satisfies Record<string, BlockDef>;

export type Block = keyof typeof BLOCKS;
export type Voxel = { x: number; y: number; z: number; b: Block };

/** Stable pseudo-random number in [0, 1), so every visit draws the same world. */
export function rand(a: number, b = 0, c = 0) {
  const n = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

/** Viewer sits at high x and high y, so tall things belong at low x and y. */
export class World {
  private cells = new Map<string, Voxel>();

  set(x: number, y: number, z: number, b: Block) {
    this.cells.set(`${x},${y},${z}`, { x, y, z, b });
    return this;
  }
  clear(x: number, y: number, z: number, w = 1, d = 1, h = 1) {
    for (let i = 0; i < w; i++)
      for (let j = 0; j < d; j++)
        for (let k = 0; k < h; k++) this.cells.delete(`${x + i},${y + j},${z + k}`);
    return this;
  }
  get(x: number, y: number, z: number) {
    return this.cells.get(`${x},${y},${z}`)?.b;
  }
  box(x: number, y: number, z: number, w: number, d: number, h: number, b: Block) {
    for (let i = 0; i < w; i++)
      for (let j = 0; j < d; j++) for (let k = 0; k < h; k++) this.set(x + i, y + j, z + k, b);
    return this;
  }
  /** Ball-ish canopy on a trunk. */
  tree(x: number, y: number, z: number, h: number, leaf: Block = "leaves", r = 2) {
    for (let i = -r; i <= r; i++)
      for (let j = -r; j <= r; j++)
        for (let k = -1; k <= r; k++)
          if (Math.abs(i) + Math.abs(j) + Math.abs(k) <= r + 0.5 + rand(x + i, y + j, k) * 0.8)
            this.set(x + i, y + j, z + h + k, leaf);
    return this.box(x, y, z, 1, 1, h, "log");
  }
  spruce(x: number, y: number, z: number, h: number) {
    this.box(x, y, z, 1, 1, h, "log");
    for (let k = 1; k <= h; k++) {
      const r = [0, 1, 1, 2, 1, 2, 1, 2][h - k];
      for (let i = -r; i <= r; i++)
        for (let j = -r; j <= r; j++)
          if (Math.abs(i) + Math.abs(j) <= r) this.set(x + i, y + j, z + k, "spruceLeaves");
    }
    return this;
  }
  /** Walls with a lit window on each visible side, under a stepped roof. */
  house(x: number, y: number, z: number, w: number, d: number, h: number, wall: Block, roof: Block) {
    this.box(x, y, z, w, d, h, wall);
    this.set(x + w - 1, y + (d >> 1), z + (h >> 1), "lamp");
    this.set(x + (w >> 1), y + d - 1, z + (h >> 1), "lamp");
    for (let k = 0; w - 2 * k > 0 && d - 2 * k > 0; k++)
      this.box(x + k, y + k, z + h + k, w - 2 * k, d - 2 * k, 1, roof);
    return this;
  }
  /** Back-to-front, which is the order a painter needs. */
  voxels() {
    return [...this.cells.values()].sort((p, q) => p.x + p.y + p.z - (q.x + q.y + q.z) || p.z - q.z);
  }
}

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const T = 8; // texture pixels per block edge
const textures = new Map<string, HTMLCanvasElement>();

function texture(b: Block, face: "top" | "left" | "right", tint: string) {
  const key = `${b}/${face}/${tint}`;
  const hit = textures.get(key);
  if (hit) return hit;
  const def: BlockDef = BLOCKS[b];
  const cv = document.createElement("canvas");
  cv.width = cv.height = T;
  const g = cv.getContext("2d")!;
  const light = def.glow ? 1 : { top: 1, left: 0.8, right: 0.62 }[face];
  const [tr, tg, tb] = def.glow ? [255, 255, 255] : rgb(tint);
  for (let v = 0; v < T; v++)
    for (let u = 0; u < T; u++) {
      // Side faces of grass show one ragged strip of turf over the soil.
      const turf = def.top && b.toLowerCase().includes("grass") && v < 2 + Math.round(rand(u, 7));
      const base = rgb(face === "top" ? (def.top ?? def.c) : turf ? def.top! : def.c);
      let m = 1;
      const n = rand(u, v, b.length + (face === "top" ? 3 : 0));
      const p = face === "top" && def.top ? "noise" : def.p;
      if (p === "planks") m = v % 4 === 3 ? 0.74 : 0.95 + n * 0.08;
      else if (p === "bricks") m = v % 4 === 3 || (u + (v > 3 ? 4 : 0)) % 8 === 7 ? 0.8 : 0.96 + n * 0.06;
      else if (p === "log") m = u % 3 === 2 ? 0.76 : 0.94 + n * 0.1;
      else if (p === "leaves") m = 0.72 + Math.floor(n * 3) * 0.16;
      else if (p === "smooth") m = 0.98 + n * 0.04;
      else m = 0.88 + Math.floor(n * 4) * 0.06;
      const [r, gr, bl] = base.map((c, i) => Math.min(255, (c * m * light * [tr, tg, tb][i]) / 255));
      g.fillStyle = `rgb(${r} ${gr} ${bl} / ${def.alpha ?? 1})`;
      g.fillRect(u, v, 1, 1);
    }
  textures.set(key, cv);
  return cv;
}

/** Draws a world to fill the canvas. `layers` caps the height, for the build-up effect. */
export function draw(cv: HTMLCanvasElement, voxels: Voxel[], tint = "#ffffff", layers = Infinity) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = cv.clientWidth * dpr;
  const H = cv.clientHeight * dpr;
  if (!W || !H) return;
  if (cv.width !== Math.round(W)) cv.width = Math.round(W);
  if (cv.height !== Math.round(H)) cv.height = Math.round(H);
  const g = cv.getContext("2d")!;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, cv.width, cv.height);
  g.imageSmoothingEnabled = false;

  let l = Infinity, r = -Infinity, t = Infinity, b = -Infinity;
  const at = new Map<string, Block>();
  for (const v of voxels) {
    at.set(`${v.x},${v.y},${v.z}`, v.b);
    l = Math.min(l, v.x - v.y - 1);
    r = Math.max(r, v.x - v.y + 1);
    t = Math.min(t, (v.x + v.y) / 2 - v.z - 1);
    b = Math.max(b, (v.x + v.y) / 2 + 1 - v.z);
  }
  const a = Math.min(W / (r - l), H / (b - t));
  const ox = (W - (r - l) * a) / 2 - l * a;
  const oy = (H - (b - t) * a) / 2 - t * a;

  const hidden = (b: Block, x: number, y: number, z: number) => {
    if (z >= layers) return false;
    const n = at.get(`${x},${y},${z}`);
    return n !== undefined && (n === b || !(BLOCKS[n] as BlockDef).alpha);
  };
  const s = 1.02 / T; // slight overdraw hides the seams between faces
  for (const { x, y, z, b: id } of voxels) {
    if (z >= layers) continue;
    const X = ox + (x - y) * a;
    const Y = oy + ((x + y) / 2 - z) * a;
    if (!hidden(id, x, y + 1, z)) {
      g.setTransform(a * s, (a / 2) * s, 0, a * s, X - a, Y - a / 2);
      g.drawImage(texture(id, "left", tint), 0, 0);
    }
    if (!hidden(id, x + 1, y, z)) {
      g.setTransform(a * s, (-a / 2) * s, 0, a * s, X, Y);
      g.drawImage(texture(id, "right", tint), 0, 0);
    }
    if (!hidden(id, x, y, z + 1)) {
      g.setTransform(a * s, (a / 2) * s, -a * s, (a / 2) * s, X, Y - a);
      g.drawImage(texture(id, "top", tint), 0, 0);
    }
  }
}
