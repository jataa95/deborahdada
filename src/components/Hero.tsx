"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { bySlug } from "@/content/works";
import { Flip } from "./Flip";

const lineup = ["blossom-season", "surfacing", "yellow-by-the-window", "half-lit"].map((s) => bySlug(s)!);
const HALF_TURN = 700;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [turned, setTurned] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const work = lineup[index];

  useEffect(() => {
    timer.current = setTimeout(() => setTurned(false), 900);
    return () => clearTimeout(timer.current);
  }, []);

  function next() {
    clearTimeout(timer.current);
    if (turned) {
      setTurned(false);
      return;
    }
    // Turn to the back, swap the painting while it is hidden, turn to face again.
    setTurned(true);
    timer.current = setTimeout(() => {
      setIndex((i) => (i + 1) % lineup.length);
      timer.current = setTimeout(() => setTurned(false), 150);
    }, HALF_TURN);
  }

  return (
    <section className="hero">
      <div className="hero-paint" aria-hidden="true" />
      <h1 className="hero-name">
        <span>Deborah</span>
        <span>Dada</span>
      </h1>
      <button type="button" className="hero-canvas" onClick={next} aria-label="Turn to the next painting">
        <Flip key={work.slug} work={work} turned={turned} eager={index === 0} sizes="(min-width: 900px) 40vw, 70vw" />
      </button>
      <p className="hero-intro">Visual artist and muralist. She shows you the back of the canvas first, then turns it round.</p>
      <div className="hero-foot">
        <button type="button" className="button" onClick={next}>
          Turn it round
        </button>
        <Link href={`/work/${work.slug}`} className="link" aria-live="polite">
          {turned ? "…" : work.title}
        </Link>
      </div>
    </section>
  );
}
