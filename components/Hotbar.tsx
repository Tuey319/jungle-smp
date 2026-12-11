"use client";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { chapters, hotbars } from "../lib/chapters";
import { draw, type Block } from "../lib/voxel";

function Icon({ block }: { block: Block }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const ro = new ResizeObserver(() => draw(cv, [{ x: 0, y: 0, z: 0, b: block }]));
    ro.observe(cv);
    return () => ro.disconnect();
  }, [block]);
  return <canvas ref={ref} aria-hidden="true" />;
}

export function Hotbar() {
  const [active, setActive] = useState<string>();
  const [bar, setBar] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActive(e.target.id);
            setBar(chapters.findIndex((c) => c.id === e.target.id) < 9 ? 0 : 1);
          } else setActive((a) => (a === e.target.id ? undefined : a));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const c of chapters) io.observe(document.getElementById(c.id)!);
    return () => io.disconnect();
  }, []);

  const { name, chapters: slots } = hotbars[bar];
  const current = slots.find((c) => c.id === active);

  // Number keys work while the hotbar has focus, so they never clash with browser or screen reader keys.
  const onKey = (e: KeyboardEvent<HTMLElement>) => {
    const links = [...e.currentTarget.querySelectorAll("a")];
    const at = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (/^[1-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      links[+e.key - 1].focus();
      links[+e.key - 1].click();
    } else if (at >= 0 && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      e.preventDefault();
      links[(at + (e.key === "ArrowRight" ? 1 : 8)) % 9].focus();
    }
  };

  return (
    <nav className="hotbar" aria-label="Chapters" onKeyDown={onKey}>
      <div className="hotbar-top">
        <p>{current ? current.title : `${name}, 9 seasons`}</p>
        <button type="button" onClick={() => setBar(1 - bar)}>
          Show {hotbars[1 - bar].name}
        </button>
      </div>
      <ol>
        {slots.map((c) => (
          <li key={c.id}>
            <a
              href={`#${c.id}`}
              title={c.title}
              aria-label={`${c.world} season ${c.season}: ${c.title}`}
              aria-current={c.id === active ? "location" : undefined}
            >
              <Icon block={c.icon} />
              <span aria-hidden="true">{c.season}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
