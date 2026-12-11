import Image from "next/image";
import type { CSSProperties } from "react";
import { Hotbar } from "../components/Hotbar";
import { Scene } from "../components/Scene";
import { Sky } from "../components/Sky";
import { chapters } from "../lib/chapters";
import { screenshots } from "../lib/screenshots";
import { site } from "../lib/site";

export default function Page() {
  const shots = screenshots();
  return (
    <>
      <main>
        <header className="hero">
          <div className="hero-text">
            <h1>Jungle SMP</h1>
            <p>
              A few friends in Bangkok started a Minecraft server. Then they started countries. This is the history of
              Richville, the Jungle and the Forest, season by season.
            </p>
            <div className="actions">
              <a className="button" href={`#${chapters[0].id}`}>Start at season 1</a>
              <a className="button quiet" href="#screenshots">See the screenshots</a>
            </div>
          </div>
          <Scene id="jungle" tint="#ffffff" build alt="A block-built jungle cape with two huge trees between two lakes." />
        </header>

        {chapters.map((c, i) => (
          <section
            key={c.id}
            id={c.id}
            className="chapter"
            aria-labelledby={`${c.id}-title`}
            style={{ "--sky-a": c.theme.sky[0], "--sky-b": c.theme.sky[1], "--ink": c.theme.ink } as CSSProperties}
          >
            <Sky weather={c.theme.weather} seed={i + 1} />
            <div className="chapter-text">
              <h2 id={`${c.id}-title`}>{c.title}</h2>
              <p className="season">{c.world} SMP, season {c.season}</p>
              <p>{c.story}</p>
              <ul className="places" aria-label="Places">
                {c.places.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
            <Scene id={c.scene} tint={c.theme.tint} alt={c.alt} />
          </section>
        ))}

        <section id="screenshots" className="gallery" aria-labelledby="screenshots-title">
          <h2 id="screenshots-title">Real screenshots</h2>
          <p>
            The scenes above are models made for this site. These pictures were taken on the servers while it was all
            happening.
          </p>
          <ul>
            {shots.map((s) => {
              const chapter = chapters.find((c) => c.id === s.chapter);
              return (
                <li key={s.file}>
                  <figure>
                    <a href={`/screenshots/${encodeURIComponent(s.file)}`}>
                      <Image
                        src={`/screenshots/${encodeURIComponent(s.file)}`}
                        alt={s.alt}
                        fill
                        sizes="(max-width: 800px) 100vw, 50vw"
                      />
                    </a>
                    <figcaption>
                      {s.caption} {chapter && <a href={`#${chapter.id}`}>{chapter.title}</a>}
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </section>
      </main>

      <footer>
        <h2>About this history</h2>
        <p>
          It is a short version of the book Chronicles of the Jungle SMP, which draws on players’ memories, messages and
          screenshots. The sources don’t always agree, and the order of events is more reliable than the dates. Every
          war, death and government here happened inside the game.
        </p>
        <p>
          Players are listed by the names used in the book. If you were there and something is wrong, or you would like
          your name taken off, tell one of the server’s admins.
        </p>
        {(site.repo || site.book) && (
          <div className="actions">
            {site.book && <a className="button" href={site.book}>Get the book</a>}
            {site.repo && <a className="button quiet" href={site.repo}>View the code</a>}
          </div>
        )}
        <p className="legal">
          Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft. The block textures
          are original to this site.
        </p>
      </footer>
      <Hotbar />
    </>
  );
}
