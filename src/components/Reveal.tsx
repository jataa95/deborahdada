"use client";

import { useEffect, useRef, useState } from "react";
import type { Work } from "@/content/works";

/** A silent clip of Deborah turning the painting round. Plays only while on screen. */
export function Reveal({ work, label }: { work: Work; label: string }) {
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
      { threshold: 0.6 },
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
    <button type="button" className="reveal" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} video: ${label}`}>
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
      <span className="reveal-state" aria-hidden="true">
        {playing ? "Pause" : "Play"}
      </span>
    </button>
  );
}
