import type { Work } from "@/content/works";
import { Picture } from "./Picture";

/** A tight crop of the paint surface, shown close to its real pixel size. */
export function Detail({ work, zoom = 2.4 }: { work: Work; zoom?: number }) {
  const [x, y] = work.focus;
  return (
    <div className="detail" style={{ "--zoom": zoom, "--x": `${x}%`, "--y": `${y}%` } as React.CSSProperties}>
      <Picture name={work.image} alt={`Close-up of the paint in ${work.title}`} sizes="(min-width: 900px) 85vw, 200vw" />
    </div>
  );
}
