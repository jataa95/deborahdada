import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Instrument_Sans } from "next/font/google";
import Link from "next/link";
import { Header } from "@/components/Header";
import { site } from "@/content/site";
import "./globals.css";

const display = Bodoni_Moda({ subsets: ["latin"], axes: ["opsz"], variable: "--font-display" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, visual artist and muralist`, template: `%s, ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#4d0c1b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer className="footer">
          <Link href="/" className="footer-mark" aria-label="Deborah Dada, home">DADA</Link>
          <div>
            <p>&copy; {site.name}</p>
            <ul>
              <li><a href={site.instagram}>Instagram</a></li>
              <li><a href={site.tiktok}>TikTok</a></li>
              <li><a href={site.threads}>Threads</a></li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
