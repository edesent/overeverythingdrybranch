import type { Metadata } from "next";
import Link from "next/link";
import Phone from "@/components/Phone";
import { church, events, pastor, sermons } from "@/lib/site";
import { fmtDay, fmtTime, nowInChurch } from "@/lib/schedule";

export const metadata: Metadata = {
  title: { absolute: "Revival | Christ Over Everything Ministry, Dry Branch GA" },
  description: "Revival at Christ Over Everything Ministry in Dry Branch, Georgia — singing first, then the Word. See dates and visiting preachers.",
  openGraph: {
    type: "website",
    siteName: "Christ Over Everything Ministry",
    title: "Revival | Christ Over Everything Ministry, Dry Branch GA",
    description: "Revival at Christ Over Everything Ministry in Dry Branch, Georgia — singing first, then the Word. See dates and visiting preachers.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Christ Over Everything Ministry, Dry Branch, Georgia" }],
  },
};

/**
 * The page for what they said was coming up. It expires itself: every event
 * in site.ts carries an `endsOn`, and the day after that this page stops
 * announcing it and says when the next one is set instead.
 */
export default function RevivalPage() {
  const today = nowInChurch().date;
  const live = events.filter((e) => e.endsOn >= today).sort((a, b) => a.start.localeCompare(b.start));
  const revival = live[0];
  const revivalSermons = sermons.filter((s) => s.here || /revival/i.test(s.note));

  return (
    <>
      <section className="fire text-cream">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-24">
          {revival ? (
            <>
              <p className="display text-[15px] tracking-[0.22em] text-cream/70">
                {church.name.toUpperCase()} · {church.city.toUpperCase()}, {church.stateCode}
              </p>
              <h1 className="display mt-4 text-[clamp(2.8rem,10vw,6.5rem)] text-cream">{revival.title}</h1>
              <p className="time mt-6 text-[clamp(1.3rem,4.4vw,2.2rem)] text-cream">
                {fmtDay(revival.start)}
                {revival.time24 ? ` · ${fmtTime(revival.time24)}` : ""}
              </p>
              {revival.when && <p className="mt-2 text-[1.05rem] text-cream/75">{revival.when}</p>}
              <p className="mt-6 max-w-2xl text-[1.1rem] leading-relaxed text-cream/85">{revival.summary}</p>
            </>
          ) : (
            <>
              <h1 className="display text-[clamp(2.4rem,8vw,5rem)] text-cream">Revival</h1>
              <p className="mt-6 max-w-2xl text-[1.1rem] leading-relaxed text-cream/85">
                The next revival isn’t on the calendar yet. Call the church, or check back here — the dates go up
                as soon as they’re set.
              </p>
            </>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6" data-reveal>
        <h2 className="display text-[clamp(1.8rem,5vw,2.8rem)] text-ink">Everyone is welcome</h2>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
          Christ Over Everything holds revival the way it always has — singing first, then the Word, with visiting
          preachers in the pulpit and the church’s own musicians playing. You do not need to know anybody and you do
          not need to dress up. Come and sit down.
        </p>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
          {pastor.called} can tell you who is preaching and how many nights it runs —{" "}
          <Phone className="underline decoration-rose underline-offset-4" fallback="call the church" /> or{" "}
          <Link href="/contact" className="underline decoration-rose underline-offset-4">
            send a message
          </Link>
          .
        </p>
      </section>

      {revivalSermons.length > 0 && (
        <section className="border-y-2 border-ink/15 bg-cream" data-reveal>
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
            <h2 className="display text-[clamp(1.8rem,5vw,2.8rem)] text-ink">What it sounds like in here</h2>
            <p className="mt-3 text-[1.05rem] leading-relaxed text-ink/75">
              Revivals and services already held in this room, from the ministry’s own YouTube and Facebook.
            </p>
            <ul className="mt-8 border-t-2 border-ink/15">
              {revivalSermons.map((s) => (
                <li key={s.id} className="border-b border-ink/15">
                  <a
                    href={s.facebook ?? `https://www.youtube.com/watch?v=${s.id}`}
                    className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4"
                  >
                    <span className="bill-line text-[clamp(1.3rem,4vw,2rem)] text-ink group-hover:text-rose-deep">
                      {s.title}
                    </span>
                    <span className="text-sm uppercase tracking-[0.14em] text-ink/50">{s.note || "Watch"}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6" data-reveal>
        <h2 className="display text-[clamp(1.8rem,5vw,2.8rem)] text-ink">Getting there</h2>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
          The church meets in {church.city}, Georgia.{" "}
          <Link href="/visit" className="underline decoration-rose underline-offset-4">
            Plan a visit
          </Link>{" "}
          for directions and what to expect.
        </p>
      </section>
    </>
  );
}
