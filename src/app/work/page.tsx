import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Work",
  description: "Every painting on the site: portraits, night scenes and still lifes on canvas, board, trays and plates.",
};

export default function WorkPage() {
  return (
    <div className="page">
      <h1>Work</h1>
      <Gallery />
    </div>
  );
}
