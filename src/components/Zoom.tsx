"use client";

import { useCallback, useRef, useState } from "react";
import type { Work } from "@/content/works";

/** Full-screen, full-resolution view. Drag or scroll to move across the paint. */
export function Zoom({ work, children }: { work: Work; children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const [open, setOpen] = useState(false);

  function show() {
    setOpen(true);
    dialog.current?.showModal();
  }

  // Width and height are known up front, so this works before the file has loaded.
  const centre = useCallback((img: HTMLImageElement | null) => {
    const p = pane.current;
    if (img && p) p.scrollTo((p.scrollWidth - p.clientWidth) / 2, (p.scrollHeight - p.clientHeight) / 3);
  }, []);

  const ratio = work.image.width / work.image.height;
  return (
    <>
      <button type="button" className="zoom-open" onClick={show} aria-label={`Look closer at ${work.title}`}>
        {children}
      </button>
      <button type="button" className="button" onClick={show}>
        Look closer
      </button>
      <dialog ref={dialog} className="zoom" onClose={() => setOpen(false)} aria-label={`${work.title}, full size`}>
        <div
          ref={pane}
          className="zoom-pane"
          tabIndex={0}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse") return;
            const p = e.currentTarget;
            p.setPointerCapture(e.pointerId);
            drag.current = { x: e.clientX, y: e.clientY, left: p.scrollLeft, top: p.scrollTop };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (d) e.currentTarget.scrollTo(d.left - (e.clientX - d.x), d.top - (e.clientY - d.y));
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
        >
          {open && (
            // The untouched file, so the brushwork is not recompressed.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={work.image.src}
              alt={work.alt}
              width={work.image.width}
              height={work.image.height}
              draggable={false}
              ref={centre}
              style={{ width: `max(${work.image.width}px, 110vw, ${Math.round(110 * ratio)}vh)` }}
            />
          )}
        </div>
        <button type="button" className="button zoom-close" onClick={() => dialog.current?.close()}>
          Close
        </button>
      </dialog>
    </>
  );
}
