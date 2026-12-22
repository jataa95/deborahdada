"use client";

import Link from "next/link";
import { useState } from "react";
import { bySlug } from "@/content/works";
import { art, Picture, type ImageName } from "./Picture";

type Slide = { slug: string; figure: ImageName; ink: string; gap: number };

/** `figure` is a cut-out that lines up exactly with its painting, so the masthead can pass behind it.
 * `gap` is the space in the middle of the masthead, in vw. */
const slides: Slide[] = [
  { slug: "blossom-season", figure: "crimson-figure", ink: "#f7dfd3", gap: 11 },
  { slug: "holding-the-moon", figure: "moon", ink: "#f4ea9c", gap: 20 },
  { slug: "yellow-by-the-window", figure: "flowers-figure", ink: "#e3eff2", gap: 18 },
];

export function Cover() {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);

  function go(to: number) {
    if (to === active) return;
    setPrevious(active);
    setActive(to);
  }

  const current = bySlug(slides[active].slug)!;

  return (
    <section className="cover" style={{ color: slides[active].ink }}>
      <h1 className="sr-only">Deborah Dada, visual artist and muralist</h1>
      {slides.map((slide, i) => {
        const work = bySlug(slide.slug)!;
        const { width, height } = art(work.image);
        const cutOut = slide.figure === work.image;
        const sizes = "(orientation: portrait) 80vw, 50vw";
        return (
          <div
            key={slide.slug}
            className="cover-slide"
            data-state={i === active ? "active" : i === previous ? "previous" : "idle"}
            style={{ background: work.tone, color: slide.ink, "--gap": `${slide.gap}vw`, "--ratio": width / height } as React.CSSProperties}
            aria-hidden={i !== active}
          >
            {!cutOut && (
              <div className="cover-stand">
                <Picture name={work.image} alt={work.alt} sizes={sizes} eager={i === 0} />
              </div>
            )}
            <p className="masthead" aria-hidden="true">
              {["D", "A", "D", "A"].map((letter, n) => (
                <span key={n}>
                  <i style={{ "--n": n } as React.CSSProperties}>{letter}</i>
                </span>
              ))}
            </p>
            <div className="cover-stand cover-figure">
              <Picture name={slide.figure} alt={cutOut ? work.alt : ""} sizes={sizes} eager={i === 0} />
            </div>
          </div>
        );
      })}
      <div className="cover-foot">
        <p>Visual artist and muralist</p>
        <Link href={`/work/${current.slug}`} aria-live="polite">
          {current.title}
        </Link>
        <div className="cover-picks" role="group" aria-label="Choose a cover">
          {slides.map((slide, i) => {
            const work = bySlug(slide.slug)!;
            return (
              <button key={slide.slug} type="button" aria-pressed={i === active} aria-label={work.title} onClick={() => go(i)}>
                <Picture name={work.image} alt="" sizes="60px" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
