import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import Link from "next/link";
import { Header } from "@/components/Header";
import { site } from "@/content/site";
import "./globals.css";

const sans = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, visual artist and muralist`, template: `%s, ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#bbb2a4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer className="footer">
          <Link href="/">{site.name}</Link>
          <ul>
            <li><Link href="/work">Paintings</Link></li>
            <li><Link href="/about">About</Link></li>
          </ul>
          <ul>
            <li><a href={site.instagram}>Instagram</a></li>
            <li><a href={site.tiktok}>TikTok</a></li>
            <li><a href={site.threads}>Threads</a></li>
          </ul>
        </footer>
      </body>
    </html>
  );
}
