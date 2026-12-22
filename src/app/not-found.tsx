import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page lost">
      <h1>Bare wall.</h1>
      <p>Nothing hangs at this address.</p>
      <Link href="/work" className="action">See the paintings</Link>
    </div>
  );
}
