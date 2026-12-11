import { rand } from "../lib/voxel";
import type { Chapter } from "../lib/chapters";

/** Square sun or moon and square weather, drawn on a 100 by 60 grid. Weather keeps to the scene's half, clear of the text. */
export function Sky({ weather, seed }: { weather: Chapter["theme"]["weather"]; seed: number }) {
  if (!weather) return null;
  const bits = weather === "sun" ? 0 : weather === "rain" ? 70 : 45;
  const size = { sun: [0, 0], moon: [0.3, 0.3], snow: [0.6, 0.6], rain: [0.16, 2.4], embers: [0.4, 0.4] }[weather];
  return (
    <svg className={`sky sky-${weather}`} viewBox="0 0 100 60" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      {(weather === "sun" || weather === "moon") && <rect className="orb" x={86} y={7} width={6} height={6} />}
      {Array.from({ length: bits }, (_, i) => (
        <rect
          key={i}
          x={(46 + rand(i, seed) * 54).toFixed(1)}
          y={(rand(i, seed, 5) * (weather === "moon" ? 34 : 60)).toFixed(1)}
          width={size[0]}
          height={size[1]}
        />
      ))}
    </svg>
  );
}
