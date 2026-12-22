import Link from "next/link";
import { Suspense } from "react";
import { ContactForm, PresetContactForm } from "@/components/Contact";
import { Cover } from "@/components/Cover";
import { Detail } from "@/components/Detail";
import { Films } from "@/components/Film";
import { Hall } from "@/components/Hall";
import { Picture } from "@/components/Picture";
import { site } from "@/content/site";
import { bySlug, works } from "@/content/works";

const details = ["surfacing", "yellow-by-the-window", "gold-on-a-plate"].map((s) => bySlug(s)!);
const films = works.filter((w, i) => works.findIndex((o) => o.reveal === w.reveal) === i);

export default function Home() {
  return (
    <>
      <Cover />

      <section className="statement">
        <p>
          Faces <Picture name="emerald" alt="" sizes="160px" /> with their eyes closed. Cabins <Picture name="cottage" alt="" sizes="240px" /> with
          the lights on. A moon <Picture name="moon" alt="" sizes="160px" /> on a tray.
        </p>
        <Link href="/about" className="action">About Deborah</Link>
      </section>

      <Hall>
        <h2>The wall</h2>
        <p>{works.length} paintings on canvas, board, a tray and a plate.</p>
        <Link href="/work" className="action">See them as a list</Link>
      </Hall>

      <section className="surface">
        <h2>Stand closer.</h2>
        <div className="surface-row">
          {details.map((work) => (
            <Link key={work.slug} href={`/work/${work.slug}`}>
              <Detail work={work} zoom={work.surface === "plate" ? 1.9 : 2.4} />
              <span>{work.title}</span>
            </Link>
          ))}
        </div>
      </section>

      <Films works={films}>
        <h2>The reveal</h2>
        <p>
          Deborah films every painting the same way: back first, then one turn. Her three pinned videos have passed
          860,000 views.
        </p>
        <a className="action" href={site.instagram}>Follow on Instagram</a>
      </Films>

      <section className="contact" id="contact">
        <div>
          <h2>Own a Dada.</h2>
          <p>
            Originals, prints and commissions, straight from the artist. Fill this in and it writes your Instagram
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
