import Link from "next/link";
import { Suspense } from "react";
import { ContactForm, PresetContactForm } from "@/components/Contact";
import { Flip } from "@/components/Flip";
import { Hero } from "@/components/Hero";
import { art, Picture } from "@/components/Picture";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";
import { bySlug, works } from "@/content/works";

const rooms = ["surfacing", "someone-is-home", "yellow-by-the-window", "between-them", "blowing-a-kiss"].map((s) => bySlug(s)!);
const objects = ["holding-the-moon", "gold-on-a-plate"].map((s) => bySlug(s)!);
const reveals = works.filter((w, i) => works.findIndex((o) => o.reveal === w.reveal) === i);

export default function Home() {
  return (
    <>
      <Hero />

      <section className="intro">
        <Picture name="artist-emerald" alt="Deborah Dada smiling beside her green painting, Surfacing." sizes="(min-width: 900px) 34vw, 90vw" />
        <div>
          <h2>&ldquo;I just want the world to see my art.&rdquo;</h2>
          <p>
            That is the caption on one of her videos. In each one, Deborah Dada stands against a painted wall, holds up
            the plain back of a canvas, and turns it round.
          </p>
          <p>
            What is on the other side changes every time: a crimson profile, a lit cabin, a child mid-kiss, a night sky
            on a tray. The paint is always thick enough to see from across the room.
          </p>
          <Link href="/about" className="link">More about Deborah</Link>
        </div>
      </section>

      <div className="rooms">
        {rooms.map((work) => {
          const { width, height } = art(work.image);
          const ratio = width / height;
          return (
            <section
              key={work.slug}
              className={`room on-${work.on}`}
              data-shape={ratio > 1.55 ? "wide" : "tall"}
              style={{ background: work.wall, "--ratio": ratio } as React.CSSProperties}
            >
              <Link href={`/work/${work.slug}`} className="room-art" aria-label={work.title}>
                <Flip work={work} onView sizes="(min-width: 900px) 60vw, 90vw" />
              </Link>
              <div className="room-text">
                <h2>{work.title}</h2>
                <p>{work.line}</p>
                <Link href={`/work/${work.slug}`} className="link">See the painting</Link>
              </div>
            </section>
          );
        })}
      </div>

      <section className="objects">
        <div className="objects-text">
          <h2>When there&rsquo;s no canvas, anything flat will do.</h2>
          <p>
            &ldquo;Revealing my painting so I can afford canvas,&rdquo; she wrote over one video, then turned round a
            dinner plate with a gold face on it. A tray got the moon.
          </p>
        </div>
        {objects.map((work) => (
          <Link key={work.slug} href={`/work/${work.slug}`} className="object">
            <Flip work={work} onView sizes="(min-width: 900px) 40vw, 80vw" />
            <span>{work.title}</span>
          </Link>
        ))}
      </section>

      <section className="reveals">
        <div className="reveals-text">
          <h2>Watch her turn them round</h2>
          <p>Her three pinned reveals on Instagram have been watched more than 860,000 times.</p>
          <a className="link" href={site.instagram}>Follow @{site.handle}</a>
        </div>
        <ul className="strip" tabIndex={0} aria-label="Reveal videos">
          {reveals.map((work) => (
            <li key={work.slug}>
              <Reveal work={work} label={`Deborah reveals ${work.title}`} />
            </li>
          ))}
        </ul>
        <Link href="/work" className="button">See all {works.length} paintings</Link>
      </section>

      <section className="contact" id="contact">
        <div>
          <h2>Take one home, or ask for your own.</h2>
          <p>
            Deborah takes messages about originals, prints and commissions on Instagram. Fill this in and it writes the
            message for you.
          </p>
        </div>
        <Suspense fallback={<ContactForm />}>
          <PresetContactForm />
        </Suspense>
      </section>
    </>
  );
}
