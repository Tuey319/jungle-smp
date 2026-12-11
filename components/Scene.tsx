"use client";
import { useEffect, useRef } from "react";
import { scenes, type SceneId } from "../lib/scenes";
import { draw } from "../lib/voxel";

/** A voxel diorama. With `build`, it stacks itself up layer by layer once. */
export function Scene({ id, alt, tint, build }: { id: SceneId; alt: string; tint: string; build?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const voxels = scenes[id]().voxels();
    const top = Math.max(...voxels.map((v) => v.z)) + 1;
    let layers = build && !still ? 0 : Infinity;
    let near = false;
    let timer: ReturnType<typeof setInterval> | undefined;
    const paint = () => near && draw(cv, voxels, tint, layers);
    const resize = new ResizeObserver(paint);
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near = true;
        seen.disconnect();
        resize.observe(cv);
        if (layers === Infinity) return;
        timer = setInterval(() => {
          if (++layers > top) {
            layers = Infinity;
            clearInterval(timer);
          }
          paint();
        }, 90);
      },
      { rootMargin: "600px" },
    );
    seen.observe(cv);
    return () => {
      seen.disconnect();
      resize.disconnect();
      clearInterval(timer);
    };
  }, [id, tint, build]);
  return <canvas ref={ref} className="scene" role="img" aria-label={alt} />;
}
