import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { Picture } from "@/components/Picture";
import { works } from "@/content/works";

export const metadata: Metadata = {
  title: "Paintings",
  description: "Every painting on the site: portraits, night scenes and still lifes on canvas, board, trays and plates.",
};

export default function WorkPage() {
  return (
    <div className="page">
      <h1>Paintings</h1>
      <ul className="columns">
        {works.map((work, i) => (
          <li key={work.slug} style={{ "--colour": work.colour } as React.CSSProperties}>
            <Link href={`/work/${work.slug}`} className="card">
              <ViewTransition name={`work-${work.slug}`}>
                <Picture name={work.image} alt={work.alt} sizes="(min-width: 1000px) 31vw, (min-width: 600px) 46vw, 92vw" eager={i < 2} />
              </ViewTransition>
              <span>
                <b>{work.title}</b> {work.medium}
                {work.year ? `, ${work.year}` : ""}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
