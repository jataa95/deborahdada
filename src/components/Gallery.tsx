"use client";

import Link from "next/link";
import { useState, ViewTransition } from "react";
import { works } from "@/content/works";
import { Flip } from "./Flip";
import { art } from "./Picture";

export function Gallery() {
  const [allTurned, setAllTurned] = useState(false);

  return (
    <>
      <div className="gallery-bar">
        <p>{works.length} paintings. The details are written on the back.</p>
        <button type="button" className="button" aria-pressed={allTurned} onClick={() => setAllTurned((t) => !t)}>
          {allTurned ? "Show the paintings" : "Show the backs"}
        </button>
      </div>
      <ul className="gallery">
        {works.map((work, i) => {
          const { width, height } = art(work.image);
          const ratio = width / height;
          return (
            <li key={work.slug} style={{ "--ratio": ratio, "--i": i } as React.CSSProperties}>
              <Link href={`/work/${work.slug}`}>
                <ViewTransition name={`work-${work.slug}`}>
                  <div>
                    <Flip work={work} turned={allTurned} eager={i < 4} sizes="(min-width: 900px) 33vw, 90vw" />
                  </div>
                </ViewTransition>
                <span className="gallery-title">{work.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
