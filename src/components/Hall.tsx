"use client";

import Link from "next/link";
import { useEffect, useRef, ViewTransition } from "react";
import { works } from "@/content/works";
import { art, Picture } from "./Picture";

/**
 * Every painting on one long wall. On desktop, scrolling down walks you along it.
 * Everywhere else it is a normal sideways-scrolling row.
 */
export function Hall({ children }: { children: React.ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = section.current;
    const t = track.current;
    if (!s || !t) return;
    const query = matchMedia("(min-width: 900px) and (min-height: 560px) and (hover: hover) and (prefers-reduced-motion: no-preference)");
    let travel = 0;

    const move = () => {
      if (!query.matches) return;
      const x = Math.min(Math.max(-s.getBoundingClientRect().top, 0), travel);
      t.style.transform = `translate3d(${-x}px, 0, 0)`;
    };
    const measure = () => {
      s.toggleAttribute("data-pinned", query.matches);
      travel = query.matches ? Math.max(t.scrollWidth - innerWidth, 0) : 0;
      s.style.height = query.matches ? `calc(100svh + ${travel}px)` : "";
      if (!query.matches) t.style.transform = "";
      move();
    };
    // Tabbing to a painting that is off to the side walks the wall to it.
    const onFocus = (e: FocusEvent) => {
      if (!query.matches || !(e.target as HTMLElement).matches(":focus-visible")) return;
      const box = (e.target as HTMLElement).getBoundingClientRect();
      const x = box.left - t.getBoundingClientRect().left + box.width / 2 - innerWidth / 2;
      t.parentElement!.scrollLeft = 0;
      scrollTo({ top: s.getBoundingClientRect().top + scrollY + Math.min(Math.max(x, 0), travel), behavior: "instant" });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    query.addEventListener("change", measure);
    addEventListener("resize", measure);
    addEventListener("scroll", move, { passive: true });
    t.addEventListener("focusin", onFocus);
    return () => {
      ro.disconnect();
      query.removeEventListener("change", measure);
      removeEventListener("resize", measure);
      removeEventListener("scroll", move);
      t.removeEventListener("focusin", onFocus);
    };
  }, []);

  return (
    <section ref={section} className="hall" aria-label="All paintings">
      <div className="hall-view">
        <div ref={track} className="hall-track">
          <div className="hall-text">{children}</div>
          {works.map((work) => {
            const { width, height } = art(work.image);
            return (
              <Link
                key={work.slug}
                href={`/work/${work.slug}`}
                className="hung"
                style={{ "--ratio": width / height, "--hang": work.hang } as React.CSSProperties}
              >
                <ViewTransition name={`work-${work.slug}`}>
                  <Picture name={work.image} alt={work.alt} sizes="(min-width: 900px) 45vw, 75vw" />
                </ViewTransition>
                <span className="hung-label">
                  <b>{work.title}</b>
                  {work.medium}
                  {work.year ? `, ${work.year}` : ""}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
