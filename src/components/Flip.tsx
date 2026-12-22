"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { numberOf, type Work } from "@/content/works";

type Props = {
  work: Work;
  sizes: string;
  eager?: boolean;
  /** Controlled face. Leave undefined to let the painting turn itself on scroll. */
  turned?: boolean;
  /** Wait for the painting to scroll into view, then turn it to face you. */
  onView?: boolean;
};

/**
 * A painting with two sides. Deborah starts every video with the back of the
 * canvas and then turns it round, so the site does too.
 */
export function Flip({ work, sizes, eager, turned, onView }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [face, setFace] = useState<"rest" | "back" | "front">("rest");

  useEffect(() => {
    const el = ref.current;
    if (!onView || !el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let armed = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio === 0 && !armed && entry.boundingClientRect.top > 0) {
          armed = true;
          setFace("back");
        } else if (entry.intersectionRatio >= 0.35) {
          if (armed) setFace("front");
          io.disconnect();
        }
      },
      { threshold: [0, 0.35] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [onView]);

  const showBack = turned ?? face === "back";
  const { width, height } = work.image;

  return (
    <div
      ref={ref}
      className={`flip flip-${work.surface}`}
      data-back={showBack || undefined}
      data-still={face === "back" || undefined}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <div className="flip-body">
        <div className="flip-front">
          <Image
            src={work.image}
            alt={work.alt}
            sizes={sizes}
            quality={88}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : undefined}
          />
        </div>
        <div className="flip-back" aria-hidden={!showBack}>
          <div className="flip-label">
            <span className="flip-dada">DADA</span>
            <span>
              No. {numberOf(work)}, {work.title}
            </span>
            <span>
              {work.medium}
              {work.year ? `, ${work.year}` : ""}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
