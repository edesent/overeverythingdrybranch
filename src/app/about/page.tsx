import type { Metadata } from "next";
import Link from "next/link";
import { church, pastor, statementOfFaith } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${pastor.styled} founded ${church.name} in ${church.founded}. Their story and what they believe.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="wall px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h1 className="display text-[clamp(2.6rem,9vw,5.5rem)] text-ink">We have come this far</h1>
          <p className="mt-5 max-w-2xl text-[1.15rem] leading-relaxed text-ink/80">
            {church.tagline}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" data-reveal>
        <div className="grid gap-12 md:grid-cols-[1fr_1.1fr] md:items-start">
          <img
            src="/photos/pastor-dee-pulpit.jpg"
            alt="Pastor Daisy Howard at the pulpit of Christ Over Everything Ministry, singing into a microphone in a white jacket, beneath the church's rose banner reading We Have Come This Far By Faith."
            className="unbox w-full rounded-sm"
            width={1280}
            height={720}
          />
          <div>
            <h2 className="display text-[clamp(1.8rem,5vw,2.8rem)] text-ink">{pastor.styled}</h2>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
              Pastor Daisy Howard — affectionately referred to as {pastor.called} — founded Christ Over Everything
              Ministry in {church.founded}.
            </p>
            <blockquote className="mt-6 border-l-4 border-rose pl-5 text-[1.1rem] leading-relaxed text-ink/85">
              “She is a great person of faith and dedication. She built the Ministry on the concept of service. She
              and all those who are a part of Christ over Everything Ministry, are always looking for ways to better
              reach those in the community.”
            </blockquote>
            <p className="mt-6 text-[1.05rem] leading-relaxed text-ink/80">
              She preaches and teaches from both subjective and objective points of view, and ignites the listeners’
              hearts ablaze through a life of not only instruction but one of both precept and example.
            </p>
            <p className="mt-4 text-sm text-ink/55">
              The two paragraphs above are the ministry’s own words, kept from their earlier website.
            </p>
            <Link href="/sermons" className="display mt-6 inline-block text-[20px] text-rose-deep underline underline-offset-[6px]">
              Hear her preach
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-ink/15 bg-cream" data-reveal>
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <h2 className="display text-[clamp(1.8rem,5vw,2.8rem)] text-ink">What we believe</h2>
          <p className="mt-4 text-[1.1rem] leading-relaxed text-ink/85">
            Christ Over Everything Ministry is committed to putting Jesus Christ first and seeking out his guidance in
            all situations.
          </p>
          <ol className="mt-8 space-y-6">
            {statementOfFaith.map((line, i) => (
              <li key={i} className="flex gap-5">
                <span className="display shrink-0 text-[1.8rem] leading-none text-rose">{i + 1}</span>
                <p className="text-[1.05rem] leading-relaxed text-ink/80">{line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6" data-reveal>
        <h2 className="display text-[clamp(1.8rem,5vw,2.8rem)] text-ink">The banner</h2>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
          There is one thing on the wall behind the pulpit, and it has been there through all of it:{" "}
          <em>We have come this far by faith</em>. It is the old hymn, and for a church that started in{" "}
          {church.founded} it is also a plain statement of fact. That is why it is the first thing on this website
          too.
        </p>
      </section>
    </>
  );
}
