import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { art, Picture } from "@/components/Picture";
import { bySlug, works } from "@/content/works";

export const metadata: Metadata = {
  title: "Paintings",
  description: "Every painting on the site: portraits, night scenes and still lifes on canvas, board, trays and plates.",
};

/** Each row shares one height, so nothing is cropped. `side` leaves breathing room on that side. */
const rows: { slugs: string[]; side?: "left" | "right" | "both" }[] = [
  { slugs: ["blossom-season", "someone-is-home"] },
  { slugs: ["holding-the-moon", "surfacing"], side: "left" },
  { slugs: ["between-them"], side: "both" },
  { slugs: ["yellow-by-the-window", "blowing-a-kiss", "half-lit"] },
  { slugs: ["where-the-light-gets-in", "kiosk-in-the-rain"], side: "right" },
  { slugs: ["gold-on-a-plate", "sideways-glance", "the-hill-that-moves"], side: "left" },
];

export default function WorkPage() {
  return (
    <div className="page">
      <h1>Paintings</h1>
      <p className="page-intro">{works.length} works. Ask about any of them.</p>
      {rows.map(({ slugs, side }) => (
        <ul key={slugs[0]} className="row" data-side={side}>
          {slugs.map((slug) => {
            const work = bySlug(slug)!;
            const { width, height } = art(work.image);
            return (
              <li key={slug} style={{ "--ratio": width / height } as React.CSSProperties}>
                <Link href={`/work/${slug}`}>
                  <ViewTransition name={`work-${slug}`}>
                    <Picture name={work.image} alt={work.alt} sizes="(min-width: 700px) 55vw, 92vw" />
                  </ViewTransition>
                  <span className="row-title">{work.title}</span>
                  <span>
                    {work.medium}
                    {work.year ? `, ${work.year}` : ""}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}
