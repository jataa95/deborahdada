"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { works } from "@/content/works";
import { art, Picture } from "./Picture";

/*
 * Every painting hangs on the inside of a cylinder with the visitor standing in the middle.
 * Lengths are in units of the painting height, so the wall scales with the screen.
 */
const GAP = 0.24;
const TURN = Math.PI * 2;
const ratios = works.map((w) => art(w.image).width / art(w.image).height);
/** Angle a flat painting covers when it hangs at this radius, gap included. */
const span = (ratio: number, radius: number) => 2 * Math.atan(ratio / 2 / radius) + GAP / radius;
/** The radius at which all of them exactly fill the circle, found by halving. */
const RADIUS = (() => {
  let low = 0.5;
  let high = 20;
  for (let i = 0; i < 40; i++) {
    const middle = (low + high) / 2;
    if (ratios.reduce((sum, r) => sum + span(r, middle), 0) > TURN) low = middle;
    else high = middle;
  }
  return Number(high.toFixed(4));
})();
/** Angle of each painting's centre. The first one is straight ahead. */
const angles = ratios.map((r, i) => {
  const before = ratios.slice(0, i).reduce((sum, x) => sum + span(x, RADIUS), 0);
  return Number((before + (span(r, RADIUS) - span(ratios[0], RADIUS)) / 2).toFixed(4));
});

/** How far away the eye is. Browsers clip anything that comes closer than this, so near edges are hidden before that. */
const EYE = 3;
const HOLD = 3800;
/** Shortest way round from one angle to another. */
const wrap = (a: number) => a - TURN * Math.round(a / TURN);

export function Panorama({ children }: { children: React.ReactNode }) {
  const view = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLUListElement>(null);
  const move = useRef<(step: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [loadAll, setLoadAll] = useState(false);
  const playing = useRef(true);

  useEffect(() => {
    const v = view.current;
    const r = ring.current;
    if (!v || !r) return;
    const items = [...r.children] as HTMLElement[];
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let now = still.matches ? 0 : -1.7;
    let target = 0;
    let index = 0;
    let frame = 0;
    let before = 0;
    let waited = 0;
    let onScreen = true;
    let hovered = false;
    let drag: { x: number; from: number; moved: boolean; speed: number; last: number } | null = null;

    const paint = () => {
      r.style.setProperty("--turn", `${now}rad`);
      items.forEach((el, i) => {
        const away = Math.abs(wrap(angles[i] - now));
        const nearEdge = RADIUS * (1 - Math.cos(away)) + (ratios[i] / 2) * Math.sin(away);
        el.toggleAttribute("data-behind", away > 1.5 || nearEdge > EYE * 0.92);
      });
    };
    const face = (i: number) => {
      index = (i + works.length) % works.length;
      target = now + wrap(angles[index] - now);
      waited = 0;
      setActive(index);
    };
    const nearest = (angle: number) =>
      angles.reduce((best, a, i) => (Math.abs(wrap(a - angle)) < Math.abs(wrap(angles[best] - angle)) ? i : best), 0);

    const tick = (time: number) => {
      const dt = Math.min(time - before, 50);
      before = time;
      if (!drag) {
        now = still.matches ? target : now + (target - now) * (1 - Math.exp(-dt / 260));
        if (playing.current && !hovered && !still.matches) waited += dt;
        if (waited > HOLD) face(index + 1);
      }
      paint();
      if (onScreen) frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (onScreen) {
        before = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    io.observe(v);
    const load = setTimeout(() => setLoadAll(true), 1200);

    const down = (e: PointerEvent) => {
      if (e.button) return;
      drag = { x: e.clientX, from: now, moved: false, speed: 0, last: e.clientX };
    };
    const slide = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 6) {
        drag.moved = true;
        v.setPointerCapture(e.pointerId);
      }
      if (!drag.moved) return;
      drag.speed = drag.speed * 0.6 + (e.clientX - drag.last) * 0.4;
      drag.last = e.clientX;
      now = drag.from - dx / (RADIUS * items[0].offsetHeight);
      const front = nearest(now);
      if (front !== index) {
        index = front;
        setActive(front);
      }
    };
    const up = () => {
      if (!drag) return;
      const { moved, speed } = drag;
      drag = null;
      if (moved) {
        face(nearest(now - (speed * 9) / (RADIUS * items[0].offsetHeight)));
        // The click that ends a drag should not open a painting.
        const stop = (e: Event) => {
          e.preventDefault();
          e.stopPropagation();
        };
        v.addEventListener("click", stop, { capture: true, once: true });
        setTimeout(() => v.removeEventListener("click", stop, { capture: true }), 60);
      }
    };
    const focus = (e: FocusEvent) => {
      if (!(e.target as HTMLElement).matches(":focus-visible")) return;
      const i = items.findIndex((el) => el.contains(e.target as Node));
      if (i >= 0) face(i);
      hovered = true;
    };
    const enter = (e: PointerEvent) => {
      hovered = e.pointerType === "mouse";
    };
    const leave = () => {
      hovered = false;
    };

    move.current = (step) => face(index + step);
    v.addEventListener("pointerdown", down);
    v.addEventListener("pointermove", slide);
    v.addEventListener("pointerup", up);
    v.addEventListener("pointercancel", up);
    v.addEventListener("pointerenter", enter);
    v.addEventListener("pointerleave", leave);
    v.addEventListener("focusin", focus);
    v.addEventListener("focusout", leave);
    return () => {
      clearTimeout(load);
      cancelAnimationFrame(frame);
      io.disconnect();
      v.removeEventListener("pointerdown", down);
      v.removeEventListener("pointermove", slide);
      v.removeEventListener("pointerup", up);
      v.removeEventListener("pointercancel", up);
      v.removeEventListener("pointerenter", enter);
      v.removeEventListener("pointerleave", leave);
      v.removeEventListener("focusin", focus);
      v.removeEventListener("focusout", leave);
    };
  }, []);

  function toggle() {
    playing.current = !auto;
    setAuto(!auto);
  }

  const current = works[active];
  return (
    <section className="hero" style={{ "--colour": current.colour } as React.CSSProperties}>
      {children}
      <div ref={view} className="pano">
        <div className="pano-stage" style={{ "--eye": EYE } as React.CSSProperties}>
        <ul ref={ring} className="pano-ring" style={{ "--radius": RADIUS } as React.CSSProperties}>
          {works.map((work, i) => {
            const near = Math.abs(wrap(angles[i])) < 0.8;
            return (
              <li key={work.slug} style={{ "--angle": `${-angles[i]}rad`, "--ratio": ratios[i] } as React.CSSProperties}>
                <Link href={`/work/${work.slug}`} draggable={false}>
                  <Picture
                    name={work.image}
                    alt={work.alt}
                    sizes={`calc(${ratios[i].toFixed(2)} * 60vh)`}
                    eager={near || loadAll}
                    priority={i === 0}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
        </div>
      </div>
      <div className="hero-foot">
        <Link href={`/work/${current.slug}`} className="hero-title">
          <b>{current.title}</b> {current.medium}
          {current.year ? `, ${current.year}` : ""}
        </Link>
        <div className="hero-controls">
          <button type="button" onClick={() => move.current(-1)} aria-label="Previous painting">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5m6-6-6 6 6 6" /></svg>
          </button>
          <button type="button" className="hero-auto" onClick={toggle} aria-label={auto ? "Pause the wall" : "Play the wall"}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={auto ? "M9 6v12M15 6v12" : "M8 5.500 18 12 8 18.500Z"} /></svg>
          </button>
          <button type="button" onClick={() => move.current(1)} aria-label="Next painting">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
