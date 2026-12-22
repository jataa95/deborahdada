import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Flip } from "@/components/Flip";
import { art, fullSize } from "@/components/Picture";
import { Reveal } from "@/components/Reveal";
import { Zoom } from "@/components/Zoom";
import { bySlug, numberOf, works } from "@/content/works";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const work = bySlug((await params).slug);
  if (!work) return {};
  const { width, height } = art(work.image);
  return {
    title: work.title,
    description: work.line,
    openGraph: { title: work.title, description: work.line, images: [{ url: fullSize(work.image), width, height, alt: work.alt }] },
  };
}

export default async function PaintingPage({ params }: Props) {
  const work = bySlug((await params).slug);
  if (!work) notFound();
  const i = works.indexOf(work);
  const previous = works[(i - 1 + works.length) % works.length];
  const next = works[(i + 1) % works.length];
  const { width, height } = art(work.image);
  const ratio = width / height;

  return (
    <article className={`painting on-${work.on}`} style={{ background: work.wall, "--ratio": ratio } as React.CSSProperties}>
      <div className="painting-main" data-shape={ratio > 1.55 ? "wide" : "tall"}>
        <div className="painting-art">
          <Zoom work={work}>
            <ViewTransition name={`work-${work.slug}`}>
              <div>
                <Flip work={work} turned={false} eager sizes="(min-width: 900px) 60vw, 92vw" />
              </div>
            </ViewTransition>
          </Zoom>
        </div>
        <div className="painting-text">
          <h1>{work.title}</h1>
          <p className="painting-line">{work.line}</p>
          <p>
            No. {numberOf(work)}. {work.medium}
            {work.year ? `, ${work.year}` : ""}.
          </p>
          <Link href={`/?painting=${work.slug}#contact`} className="link">Ask about this painting</Link>
        </div>
      </div>
      <section className="painting-reveal">
        <Reveal work={work} label={`Deborah reveals ${work.title}`} />
        <div>
          <h2>The turn</h2>
          <p>Deborah holding the real thing, so you can see how big it is and how the paint catches the light.</p>
        </div>
      </section>
      <nav className="painting-nav" aria-label="More paintings">
        <Link href={`/work/${previous.slug}`}><span>Previous</span>{previous.title}</Link>
        <Link href={`/work/${next.slug}`}><span>Next</span>{next.title}</Link>
      </nav>
    </article>
  );
}
