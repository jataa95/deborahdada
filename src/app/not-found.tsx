import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page lost">
      <h1>Page not found</h1>
      <p>That address doesn&rsquo;t lead anywhere, but the paintings are all here.</p>
      <Link href="/work" className="button">See the paintings</Link>
    </div>
  );
}
