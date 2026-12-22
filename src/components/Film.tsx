"use client";

import { useEffect, useRef, useState } from "react";
import type { Work } from "@/content/works";

/** One silent clip of Deborah turning a painting round. Plays only while on screen. */
export function Film({ work }: { work: Work }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) stopped.current = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !stopped.current) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    stopped.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  const [width, height] = work.revealSize;
  return (
    <button type="button" className="film" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} the video of ${work.title}`}>
      <video
        ref={ref}
        src={`/reveals/${work.reveal}.mp4`}
        poster={`/reveals/${work.reveal}.webp`}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <span aria-hidden="true">{playing ? "Pause" : "Play"}</span>
    </button>
  );
}

/** A programme of clips: pick a title, watch that one. */
export function Films({ works, children }: { works: Work[]; children: React.ReactNode }) {
  const [active, setActive] = useState(0);
  return (
    <section className="films">
      <div className="films-text">{children}</div>
      <Film key={works[active].slug} work={works[active]} />
      <ul className="films-list">
        {works.map((work, i) => (
          <li key={work.slug}>
            <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
              {work.title}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
