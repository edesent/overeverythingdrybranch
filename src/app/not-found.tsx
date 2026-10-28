import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wall mx-auto flex max-w-2xl flex-col items-center px-5 py-28 text-center">
      <h1 className="display text-[clamp(2.2rem,7vw,3.6rem)] text-ink">This page is not here.</h1>
      <p className="mt-4 text-[1.05rem] text-ink/75">But the door is still open.</p>
      <Link
        href="/"
        className="display mt-8 rounded-sm bg-rose-deep px-7 py-3 text-[20px] text-cream transition-colors hover:bg-ink"
      >
        Back to the home page
      </Link>
    </section>
  );
}
