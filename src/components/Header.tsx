"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

/** Steps out of the way going down, comes back when you scroll up. */
export function Header() {
  const home = usePathname() === "/";
  const [state, setState] = useState<"top" | "hidden" | "shown">("top");

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) setState("top");
      else if (Math.abs(y - last) > 6) setState(y > last ? "hidden" : "shown");
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    // The page can load already scrolled: a #contact link, or going back.
    const first = requestAnimationFrame(onScroll);
    return () => {
      cancelAnimationFrame(first);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="header" data-state={state}>
      {/* The home page opens with the name at full width, so the small one waits until you scroll. */}
      {home && state === "top" ? <span>Visual artist<i> and muralist</i></span> : <Link href="/">{site.name}</Link>}
      <nav aria-label="Main">
        <Link href="/work">Paintings</Link>
        <Link href="/about">About</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}
