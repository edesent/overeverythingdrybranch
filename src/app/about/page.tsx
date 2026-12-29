import type { Metadata } from "next";
import Link from "next/link";
import { church, pastor, statementOfFaith } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "About Pastor Dee | Christ Over Everything Ministry" },
  description: "Pastor Dee founded Christ Over Everything Ministry in Dry Branch in 2019. We have come this far by faith — our story, our faith, The Restoration Project.",
  openGraph: {
    type: "website",
    siteName: "Christ Over Everything Ministry",
    title: "About Pastor Dee | Christ Over Everything Ministry",
    description: "Pastor Dee founded Christ Over Everything Ministry in Dry Branch in 2019. We have come this far by faith — our story, our faith, The Restoration Project.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Christ Over Everything Ministry, Dry Branch, Georgia" }],
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="wall px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h1 className="display text-[clamp(2.6rem,9vw,5.5rem)] text-ink">We have come this far</h1>
          <p className="mt-5 max-w-2xl text-[1.15rem] leading-relaxed text-ink/80">{church.tagline}.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" data-reveal>
        <div className="grid gap-12 md:grid-cols-[1fr_1.1fr] md:items-start">
          <img
            src={pastor.photo}
            alt={`${pastor.styled}, smiling, in a navy dress with a gold zipper and gold pendant necklace.`}
            className="mx-auto aspect-[4/5] w-full max-w-sm rounded-sm object-cover object-top ring-4 ring-gold md:max-w-none"
            width={780}
            height={974}
          />
          <div>
            <h2 className="display text-[clamp(1.8rem,5vw,2.8rem)] text-ink">{pastor.styled}</h2>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
              Pastor Daisy Howard — affectionately referred to as {pastor.called} — founded Christ Over Everything
              Ministry in {church.founded}.
            </p>
            <blockquote className="mt-6 border-l-4 border-rose pl-5 text-[1.1rem] leading-relaxed text-ink/85">
              “She is a great person of faith and dedication. She built the Ministry on the concept of service. She and
              all those who are a part of Christ over Everything Ministry, are always looking for ways to better reach
              those in the community.”
            </blockquote>
            <p className="mt-6 text-[1.05rem] leading-relaxed text-ink/80">
              She preaches and teaches from both subjective and objective points of view, and ignites the listeners’
              hearts ablaze through a life of not only instruction but one of both precept and example.
            </p>
            <p className="mt-4 text-sm text-ink/55">
              The two paragraphs above are the ministry’s own words, kept from their earlier website.
            </p>
            <Link
              href="/sermons"
              className="display mt-6 inline-block text-[20px] text-rose-deep underline underline-offset-[6px]"
            >
              Hear her preach
            </Link>
          </div>
        </div>
      </section>

      <section id="statement-of-faith" className="border-y-2 border-ink/15 bg-cream" data-reveal>
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <p className="display text-[16px] uppercase tracking-[0.18em] text-rose-deep">What we believe</p>
          <h2 className="display mt-2 text-[clamp(1.8rem,5vw,2.8rem)] text-ink">Statement of Faith</h2>
          <p className="mt-5 max-w-3xl text-[1.1rem] leading-relaxed text-ink/85">
            Christ Over Everything Ministry is committed to putting Jesus Christ first and seeking out His guidance in
            all situations.
          </p>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2">
            {statementOfFaith.map((line, i) => (
              <li key={line} className="border-l-4 border-gold bg-wall/70 px-5 py-5">
                <span className="display text-[1rem] uppercase tracking-[0.14em] text-rose-deep">
                  We believe · {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 text-[1.02rem] leading-relaxed text-ink/80">{line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6" data-reveal>
        <h2 className="display text-[clamp(1.8rem,5vw,2.8rem)] text-ink">The banner</h2>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
          There is one thing on the wall behind the pulpit, and it has been there through all of it:{" "}
          <em>We have come this far by faith</em>. It is the old hymn, and for a church that started in {church.founded}{" "}
          it is also a plain statement of fact. That is why it hangs at the top of this website too.
        </p>
      </section>
    </>
  );
}
