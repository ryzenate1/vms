import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap section">
      <h1 className="h1">That page isn’t here.</h1>
      <p className="lead mt-6 measure">The link may be old or mistyped. Start from the home page or ask us directly.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-ink">Go to home</Link>
        <Link href="/contact" className="btn btn-line">Contact</Link>
      </div>
    </section>
  );
}
