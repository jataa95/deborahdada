import images from "@/content/images.json";

export type ImageName = keyof typeof images;

export type Art = { width: number; height: number; sources: { src: string; width: number }[] };

export const art = (name: ImageName): Art => images[name];

/** The largest version, for the close-up view and link previews. */
export const fullSize = (name: ImageName) => art(name).sources.at(-1)!.src;

type Props = { name: ImageName; alt: string; sizes: string; eager?: boolean; priority?: boolean };

/** Serves the WebP files made by scripts/images.mjs. Never touches an image optimiser. */
export function Picture({ name, alt, sizes, eager, priority }: Props) {
  const { width, height, sources } = art(name);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt}
      width={width}
      height={height}
      loading={eager || priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      draggable={false}
      sizes={sizes}
      srcSet={sources.map((s) => `${s.src} ${s.width}w`).join(", ")}
      src={sources[Math.min(1, sources.length - 1)].src}
    />
  );
}
