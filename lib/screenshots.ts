import fs from "node:fs";
import path from "node:path";
import captions from "../public/screenshots/captions.json";

export type Shot = { file: string; caption: string; alt: string; chapter?: string };

/** Every image in public/screenshots. Captions are optional. */
export function screenshots(): Shot[] {
  const dir = path.join(process.cwd(), "public", "screenshots");
  const known = captions as Record<string, { caption?: string; alt?: string; chapter?: string }>;
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f))
    .sort()
    .map((file) => {
      const fallback = path.parse(file).name.replace(/[-_]+/g, " ");
      const c = known[file] ?? {};
      return { file, caption: c.caption ?? fallback, alt: c.alt ?? c.caption ?? fallback, chapter: c.chapter };
    });
}
