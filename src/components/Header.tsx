"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Picture, type ImageName } from "./Picture";

const links: { href: string; label: string; image: ImageName }[] = [
  { href: "/", label: "Home", image: "crimson" },
  { href: "/work", label: "Paintings", image: "flowers" },
  { href: "/about", label: "About", image: "artist-emerald" },
  { href: "/#contact", label: "Contact", image: "emerald" },
];

/** Logo and menu button. Steps out of the way going down, comes back when you scroll up. */
export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<"top" | "hidden" | "shown">("top");
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(0);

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

  function show() {
    menu.current?.showModal();
    setOpen(true);
  }
  const close = () => menu.current?.close();

  return (
    <>
      <header className="header" data-state={state}>
        <Link href="/" className="logo" aria-label={`${site.name}, home`}>dadadeborah</Link>
        <button type="button" className="menu-button" onClick={show} aria-haspopup="dialog" aria-expanded={open}>
          Menu
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8.500h18M3 15.500h18" /></svg>
        </button>
      </header>

      <dialog ref={menu} className="menu" aria-label="Menu" onClose={() => setOpen(false)}>
        <div className="menu-bar">
          <Link href="/" className="logo" aria-label={`${site.name}, home`} onClick={close}>dadadeborah</Link>
          <button type="button" className="menu-button" onClick={close}>
            Close
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5.500 5.500 13 13m0-13-13 13" /></svg>
          </button>
        </div>
        <nav aria-label="Main">
          <ul>
            {links.map((link, i) => (
              <li key={link.href}>
                <Link href={link.href} onClick={close} onPointerEnter={() => setPreview(i)} onFocus={() => setPreview(i)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-art" aria-hidden="true">
          {links.map((link, i) => (
            <div key={link.href} data-on={i === preview || undefined}>
              <Picture name={link.image} alt="" sizes="35vw" />
            </div>
          ))}
        </div>
        <ul className="menu-social">
          <li><a href={site.instagram}>Instagram</a></li>
          <li><a href={site.tiktok}>TikTok</a></li>
          <li><a href={site.threads}>Threads</a></li>
        </ul>
      </dialog>
    </>
  );
}
