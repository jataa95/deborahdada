import Link from "next/link";
import { Suspense } from "react";
import { ContactForm, PresetContactForm } from "@/components/Contact";
import { Detail } from "@/components/Detail";
import { Film } from "@/components/Film";
import { Panorama } from "@/components/Panorama";
import { Picture } from "@/components/Picture";
import { site } from "@/content/site";
import { bySlug, works } from "@/content/works";

const selected = ["blossom-season", "someone-is-home", "between-them", "holding-the-moon", "surfacing"].map((s) => bySlug(s)!);
const films = ["surfacing", "yellow-by-the-window", "gold-on-a-plate", "half-lit"].map((s) => bySlug(s)!);

export default function Home() {
  return (
    <>
      <Panorama>
        <h1 className="name">
          <span>Deborah</span> <span>Dada</span>
        </h1>
      </Panorama>

      <section className="intro">
        <Picture name="artist-emerald" alt="Deborah Dada holding her painting Surfacing" sizes="(min-width: 900px) 34vw, 70vw" />
        <div>
          <p className="large">
            Deborah Dada paints faces, night scenes and flowers. On canvas, on board, and sometimes on a tray or a
            dinner plate.
          </p>
          <Link href="/about" className="link">More about Deborah Dada</Link>
        </div>
      </section>

      <section className="selected">
        <div className="section-head">
          <h2>Selected paintings</h2>
          <Link href="/work" className="link">See all {works.length}</Link>
        </div>
        <ul>
          {selected.map((work) => (
            <li key={work.slug} style={{ "--colour": work.colour } as React.CSSProperties}>
              <Link href={`/work/${work.slug}`} className="card">
                <Picture name={work.image} alt={work.alt} sizes="(min-width: 900px) 60vw, 92vw" />
                <span>
                  <b>{work.title}</b> {work.medium}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="reveals">
        <div className="section-head">
          <h2>Watch her turn them round</h2>
          <a href={site.instagram} className="link">More on Instagram</a>
        </div>
        <ul>
          {films.map((work) => (
            <li key={work.slug}>
              <Film work={work} />
            </li>
          ))}
        </ul>
      </section>

      <section className="contact" id="contact">
        <Detail work={bySlug("surfacing")!} zoom={2.2} />
        <div className="contact-body">
          <h2>Want one on your wall?</h2>
          <p>
            Ask about originals, prints, commissions and murals. Fill this in and it writes your Instagram message to
            Deborah Dada for you.
          </p>
          <Suspense fallback={<ContactForm />}>
            <PresetContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
