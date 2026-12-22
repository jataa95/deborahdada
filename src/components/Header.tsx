"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

/** Clear at the top of the page, out of the way going down, back when you scroll up. */
export function Header() {
  const path = usePathname();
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

  const onDark = path === "/" || path.startsWith("/work/");
  return (
    <header className="header" data-state={state} data-dark={onDark || undefined}>
      <Link href="/">{site.name}</Link>
      <nav aria-label="Main">
        <Link href="/work">Paintings</Link>
        <Link href="/about">About</Link>
        <Link href="/#contact">Enquire</Link>
      </nav>
    </header>
  );
}
