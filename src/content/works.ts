import type { StaticImageData } from "next/image";
import butterfly from "@/art/butterfly.jpg";
import child from "@/art/child.jpg";
import cottage from "@/art/cottage.jpg";
import crimson from "@/art/crimson.jpg";
import doorway from "@/art/doorway.jpg";
import emerald from "@/art/emerald.jpg";
import flowers from "@/art/flowers.jpg";
import mono from "@/art/mono.jpg";
import moon from "@/art/moon.webp";
import plate from "@/art/plate.webp";
import street from "@/art/street.jpg";
import waiting from "@/art/waiting.jpg";
import wave from "@/art/wave.jpg";

export type Surface = "canvas" | "board" | "tray" | "plate";

export type Work = {
  slug: string;
  /** Working titles. Replace with Deborah's own. */
  title: string;
  image: StaticImageData;
  alt: string;
  surface: Surface;
  medium: string;
  /** Only set when the date is legible in her signature. */
  year?: number;
  line: string;
  /** File name in /public/reveals, without extension. */
  reveal: string;
  revealSize: [number, number];
  /** Colour of the wall this painting hangs on. */
  wall: string;
  /** Text colour that is legible on that wall. */
  on: "ink" | "paper";
};

// Order matters: it decides how the rows on /work pack together.
export const works: Work[] = [
  {
    slug: "blossom-season",
    title: "Blossom Season",
    image: crimson,
    alt: "Profile of a person with crimson skin, closed eyes and a full black afro, wearing a cream collared jacket beside flowering branches on gold.",
    surface: "canvas",
    medium: "Paint on canvas",
    line: "Crimson skin, eyes closed, chin lifted into the light. Fifty hours of work, by her own count.",
    reveal: "crimson",
    revealSize: [540, 960],
    wall: "#c9c8c2",
    on: "ink",
  },
  {
    slug: "surfacing",
    title: "Surfacing",
    image: emerald,
    alt: "A face with closed eyes and red lips rising out of thick green and white strokes that read as water.",
    surface: "canvas",
    medium: "Paint on canvas",
    line: "Green water closes over everything except the brow, the nose and one very red mouth.",
    reveal: "emerald",
    revealSize: [540, 960],
    wall: "#ef9a7b",
    on: "ink",
  },
  {
    slug: "holding-the-moon",
    title: "Holding the Moon",
    image: moon,
    alt: "A figure painted in blue wraps both hands around a glowing yellow moon against a starry black sky, on the inside of a rounded tray.",
    surface: "tray",
    medium: "Paint on a tray",
    line: "A whole night sky on the inside of a tray, with two blue hands wrapped around the moon.",
    reveal: "moon",
    revealSize: [540, 960],
    wall: "#e9cf4a",
    on: "ink",
  },
  {
    slug: "yellow-by-the-window",
    title: "Yellow by the Window",
    image: flowers,
    alt: "Yellow flowers with red centres in a glass vase on a sunlit windowsill, blue sea outside.",
    surface: "canvas",
    medium: "Paint on canvas",
    year: 2026,
    line: "Sun through a window, sea behind the glass, and petals laid on thick enough to cast shadows.",
    reveal: "flowers",
    revealSize: [540, 960],
    wall: "#1d4f78",
    on: "paper",
  },
  {
    slug: "someone-is-home",
    title: "Someone Is Home",
    image: cottage,
    alt: "A log cabin with every window lit, under a green night sky with a full moon, a path and a small pond.",
    surface: "canvas",
    medium: "Paint on canvas",
    line: "Every window is lit. Smoke from the chimney, a path through the grass, a moon doing the rest.",
    reveal: "cottage",
    revealSize: [540, 832],
    wall: "#12342d",
    on: "paper",
  },
  {
    slug: "gold-on-a-plate",
    title: "Gold on a Plate",
    image: plate,
    alt: "A face built from gold, orange and white strokes on the black interior of a round plate.",
    surface: "plate",
    medium: "Paint on a plate",
    line: "A face made of nothing but gold, rust and white, looking up from the bottom of a plate.",
    reveal: "plate",
    revealSize: [540, 960],
    wall: "#e07a3d",
    on: "ink",
  },
  {
    slug: "blowing-a-kiss",
    title: "Blowing a Kiss",
    image: child,
    alt: "A small child in a knitted white hat and red zip jacket puckers their lips.",
    surface: "board",
    medium: "Paint on board",
    year: 2025,
    line: "Knitted hat, red jacket, full pucker. Even the zip gets the thick-paint treatment.",
    reveal: "children",
    revealSize: [540, 960],
    wall: "#3a2140",
    on: "paper",
  },
  {
    slug: "sideways-glance",
    title: "Sideways Glance",
    image: butterfly,
    alt: "A person with yellow hair and a blue and white butterfly on their cheek looks back over one shoulder.",
    surface: "board",
    medium: "Paint on board",
    year: 2025,
    line: "A butterfly on the cheek, white shards scattered behind, and a look that lasts a second too long.",
    reveal: "children",
    revealSize: [540, 960],
    wall: "#2b6f9c",
    on: "paper",
  },
  {
    slug: "between-them",
    title: "Between Them",
    image: waiting,
    alt: "A woman in a gold skirt covers her face with her hands on a sofa, between two blurred men in suits.",
    surface: "canvas",
    medium: "Oil on canvas",
    line: "Two men blur into the sofa. She is the only one in focus, and she is hiding her face.",
    reveal: "waiting",
    revealSize: [540, 924],
    wall: "#3b2a22",
    on: "paper",
  },
  {
    slug: "half-lit",
    title: "Half Lit",
    image: mono,
    alt: "A close-up face in swirling black, white and grey strokes, looking past the viewer.",
    surface: "board",
    medium: "Paint on board",
    line: "No colour at all. Just black, white, and paint pushed around until it looks back at you.",
    reveal: "mono",
    revealSize: [540, 960],
    wall: "#a34338",
    on: "paper",
  },
  {
    slug: "the-hill-that-moves",
    title: "The Hill That Moves",
    image: wave,
    alt: "A dark blue hill shaped like a breaking wave above a green shoreline and open blue water.",
    surface: "canvas",
    medium: "Paint on canvas",
    line: "A hill that breaks like a wave. The smallest canvas here, small enough to hold in two hands.",
    reveal: "wave",
    revealSize: [540, 960],
    wall: "#b3202a",
    on: "paper",
  },
  {
    slug: "where-the-light-gets-in",
    title: "Where the Light Gets In",
    image: doorway,
    alt: "A small figure sits hunched in a bright doorway at the end of a dark green room.",
    surface: "canvas",
    medium: "Paint on canvas",
    line: "A dark green room, one open door, and someone small sitting exactly where the light lands.",
    reveal: "doorway",
    revealSize: [540, 960],
    wall: "#e7b3a6",
    on: "ink",
  },
  {
    slug: "kiosk-in-the-rain",
    title: "Kiosk in the Rain",
    image: street,
    alt: "A child in a yellow coat and red hat stands by a lit kiosk on a rain-blue street as headlights approach.",
    surface: "canvas",
    medium: "Paint on canvas",
    line: "A yellow coat, a lit kiosk, headlights coming. The rest of the street has dissolved into rain.",
    reveal: "street",
    revealSize: [540, 960],
    wall: "#f0bd3a",
    on: "ink",
  },
];

export const bySlug = (slug: string) => works.find((w) => w.slug === slug);
export const numberOf = (w: Work) => String(works.indexOf(w) + 1).padStart(2, "0");
