import Link from "next/link";
import { site } from "@/content/site";

export function Header() {
  return (
    <header className="header">
      <Link href="/" className="chip">
        {site.name}
      </Link>
      <nav className="chip" aria-label="Main">
        <Link href="/work">Work</Link>
        <Link href="/about">About</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <p>&copy; {site.name}. All paintings are her own.</p>
      <ul>
        <li><a href={site.instagram}>Instagram</a></li>
        <li><a href={site.tiktok}>TikTok</a></li>
        <li><a href={site.threads}>Threads</a></li>
      </ul>
    </footer>
  );
}
