import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import crimson from "@/art/artist-crimson.jpg";
import flowers from "@/art/artist-flowers.jpg";
import mono from "@/art/artist-mono.jpg";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Deborah Dada is a visual artist and muralist who paints on canvas, board, trays and plates.",
};

export default function AboutPage() {
  return (
    <div className="page about">
      <h1>She turns it round, and there you are.</h1>
      <div className="about-grid">
        <Image src={mono} alt="Deborah holding her black and white portrait, Half Lit, in front of an ochre and red wall." sizes="(min-width: 900px) 40vw, 92vw" loading="eager" />
        <div className="about-text">
          <p className="about-lead">Deborah Dada is a visual artist and muralist.</p>
          <p>
            She paints faces more than anything: eyes closed, half submerged, half lit, or staring straight back. Between
            them come night cabins, wet streets and flowers on a windowsill.
          </p>
          <p>
            She works on canvas and board, and on whatever else is to hand. One of the paintings here is on a tray.
            Another is on a plate.
          </p>
          <p>
            Her Instagram bio starts with &ldquo;GOD first&rdquo; and then &ldquo;Welcome to my Art world.&rdquo; Most
            people find that world through her reveal videos, where the back of a canvas becomes a painting in a single
            turn.
          </p>
          <dl>
            <div><dt>Works on</dt><dd>Canvas, board, trays, plates, walls</dd></div>
            <div><dt>Available for</dt><dd>Originals, prints, commissions</dd></div>
            <div><dt>Instagram</dt><dd><a href={site.instagram}>@{site.handle}</a></dd></div>
          </dl>
          <Link href="/#contact" className="button">Message Deborah</Link>
        </div>
      </div>
      <div className="about-pair">
        <Image src={flowers} alt="Deborah smiling beside Yellow by the Window." sizes="(min-width: 900px) 45vw, 92vw" />
        <Image src={crimson} alt="Deborah peeking out from behind Blossom Season, a canvas nearly as tall as she is." sizes="(min-width: 900px) 45vw, 92vw" />
      </div>
    </div>
  );
}
