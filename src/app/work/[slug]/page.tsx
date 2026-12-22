import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Detail } from "@/components/Detail";
import { Film } from "@/components/Film";
import { art, fullSize, Picture } from "@/components/Picture";
import { Zoom } from "@/components/Zoom";
import { bySlug, works } from "@/content/works";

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
  const next = works[(works.indexOf(work) + 1) % works.length];
  const { width, height } = art(work.image);
  const ratio = width / height;

  return (
    <article className="painting" style={{ background: work.tone, "--ratio": ratio } as React.CSSProperties}>
      <div className="painting-main" data-shape={ratio > 1.2 ? "wide" : "tall"}>
        <div className="painting-art">
          <Zoom work={work}>
            <ViewTransition name={`work-${work.slug}`}>
              <Picture name={work.image} alt={work.alt} sizes="(min-width: 900px) 65vw, 92vw" eager />
            </ViewTransition>
          </Zoom>
        </div>
        <h1>{work.title}</h1>
        <div className="painting-text">
          <p>{work.line}</p>
          <p>
            {work.medium}
            {work.year ? `, ${work.year}` : ""}
          </p>
          <Link href={`/?painting=${work.slug}#contact`} className="action">Ask about this painting</Link>
        </div>
      </div>
      <div className="painting-more">
        <Detail work={work} zoom={ratio > 1.2 ? 1.1 : 2.2} />
        <Film work={work} />
      </div>
      <Link href={`/work/${next.slug}`} className="painting-next" style={{ background: next.tone }}>
        <span>Next</span>
        <b>{next.title}</b>
        <Picture name={next.image} alt="" sizes="30vw" />
      </Link>
    </article>
  );
}
