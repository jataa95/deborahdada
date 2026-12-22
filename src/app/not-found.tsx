import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page lost">
      <h1>Nothing on this side.</h1>
      <p>That page doesn&rsquo;t exist. The paintings are all still here.</p>
      <Link href="/work" className="button">See the work</Link>
    </div>
  );
}
