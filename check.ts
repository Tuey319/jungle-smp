// npm run check: text contrast on every sky, data integrity, and scene sanity.
import assert from "node:assert/strict";
import fs from "node:fs";
import { chapters, hotbars } from "./lib/chapters.ts";
import { scenes } from "./lib/scenes.ts";
import { BLOCKS } from "./lib/voxel.ts";

const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

assert.deepEqual(hotbars.map((h) => h.chapters.length), [9, 9], "a hotbar has nine slots");
assert.equal(new Set(chapters.map((c) => c.id)).size, chapters.length, "chapter ids are unique");
for (const c of chapters) {
  for (const sky of c.theme.sky) {
    const ratio = contrast(c.theme.ink, sky);
    assert.ok(ratio >= 4.5, `${c.id}: text on ${sky} is ${ratio.toFixed(2)}:1, needs 4.5:1`);
  }
  assert.ok(c.icon in BLOCKS, `${c.id}: unknown icon ${c.icon}`);
  const v = scenes[c.scene]().voxels();
  assert.ok(v.length > 100 && v.every((p) => p.b in BLOCKS && [p.x, p.y, p.z].every(Number.isInteger)), `${c.id}: broken scene`);
}
const captions = JSON.parse(fs.readFileSync("public/screenshots/captions.json", "utf8"));
for (const [file, c] of Object.entries<{ chapter?: string }>(captions)) {
  assert.ok(fs.existsSync(`public/screenshots/${file}`), `captions.json names a missing file: ${file}`);
  assert.ok(!c.chapter || chapters.some((x) => x.id === c.chapter), `${file}: unknown chapter ${c.chapter}`);
}
console.log(`OK: ${chapters.length} chapters, ${Object.keys(captions).length} captioned screenshots`);
