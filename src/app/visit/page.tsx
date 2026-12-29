import type { Metadata } from "next";
import Link from "next/link";
import Phone from "@/components/Phone";
import { church, events, pastor, scheduleConfirmed, services } from "@/lib/site";
import { fmtDay, fmtTime, nowInChurch, upcoming } from "@/lib/schedule";

export const metadata: Metadata = {
  title: { absolute: "Visit Us | Christ Over Everything Ministry, Dry Branch GA" },
  description: "Sunday worship 10am, Bible study Thursdays 7pm, prayer call Saturdays 9pm. 5600 Bullard Road, Dry Branch, GA. All are welcome.",
  openGraph: {
    type: "website",
    siteName: "Christ Over Everything Ministry",
    title: "Visit Us | Christ Over Everything Ministry, Dry Branch GA",
    description: "Sunday worship 10am, Bible study Thursdays 7pm, prayer call Saturdays 9pm. 5600 Bullard Road, Dry Branch, GA. All are welcome.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Christ Over Everything Ministry, Dry Branch, Georgia" }],
  },
};

export default function VisitPage() {
  // Dated events lead, however far off they are — a list that is only
  // "Bible Study, Sunday Worship, Bible Study" tells a visitor nothing.
  // Then the next few regular gatherings.
  const today = nowInChurch().date;
  const dated = events
    .filter((e) => e.endsOn >= today)
    .sort((a, b) => a.start.localeCompare(b.start))
    .map((e) => ({ date: e.start, time24: e.time24 ?? "00:00", title: e.title, when: e.when }));
  const soon = [...dated, ...upcoming(5).filter((x) => x.kind !== "event")];

  const mapQuery = `${church.streetNumber} ${church.street}, ${church.city}, ${church.stateCode} ${church.zip}`;

  return (
    <>
      <section className="wall px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h1 className="display text-[clamp(2.6rem,9vw,5.5rem)] text-ink">Come and worship</h1>
          <p className="mt-5 max-w-2xl text-[1.1rem] leading-relaxed text-ink/80">
            About thirty-five people worship here on a Sunday. You will be noticed, and you will be glad you came.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6" data-reveal>
        <h2 className="display text-[clamp(1.8rem,5vw,2.8rem)] text-ink">The week</h2>
        <ul className="mt-8 divide-y divide-ink/15 border-y-2 border-ink/15">
          {services.map((s) => (
            <li key={s.id} className="py-5">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="display text-[clamp(1.4rem,4vw,2.1rem)] text-ink">{s.name}</span>
                <span className="time text-[clamp(1.05rem,3vw,1.4rem)] text-rose-deep">
                  {s.rule} · {fmtTime(s.time24)}
                </span>
              </div>
              <p className="mt-1 text-ink/70">{s.note}</p>
              {s.dialIn && (
                <a
                  href={`tel:+1${s.dialIn.replace(/\D/g, "")}`}
                  className="time mt-2 inline-block text-[1.4rem] text-rose-deep underline underline-offset-4"
                >
                  Dial in: {s.dialIn}
                </a>
              )}
            </li>
          ))}
        </ul>

        {!scheduleConfirmed && (
          <p className="mt-8 max-w-2xl border-l-4 border-rose pl-4 text-[1.02rem] leading-relaxed text-ink/75">
            These times have not been confirmed by the church yet — they are a starting point, not a promise. Please{" "}
            <Phone className="underline decoration-rose underline-offset-4" fallback="call the church" /> before you
            come.
          </p>
        )}
      </section>

      {soon.length > 0 && (
        <section className="border-y-2 border-ink/15 bg-cream" data-reveal>
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
            <h2 className="display text-[clamp(1.8rem,5vw,2.8rem)] text-ink">What’s coming up</h2>
            <p className="mt-3 text-ink/70">
              This list fills itself in from the service times and from anything added to the calendar. Dated events
              drop off by themselves once they are over.
            </p>
            <ul className="mt-8 space-y-4">
              {soon.map((e, i) => (
                <li key={`${e.date}-${e.title}-${i}`} className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="time w-full shrink-0 text-rose-deep sm:w-52">
                    {fmtDay(e.date, { weekday: "short", month: "short", day: "numeric" })}
                    {e.time24 && e.time24 !== "00:00" ? ` · ${fmtTime(e.time24)}` : ""}
                  </span>
                  <span className="display text-[clamp(1.2rem,3.4vw,1.6rem)] text-ink">{e.title}</span>
                  {"when" in e && e.when && <span className="w-full text-sm text-ink/60 sm:pl-56">{e.when}</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6" data-reveal>
        <h2 className="display text-[clamp(1.8rem,5vw,2.8rem)] text-ink">Where we are</h2>

        <p className="time mt-4 text-[1.15rem] text-ink/85">
          {church.streetNumber} {church.street}, {church.city}, {church.stateCode} {church.zip}
        </p>

        <div className="mt-8 overflow-hidden rounded-sm border-2 border-ink/15">
          <iframe
            title={`Map of ${church.city}, Georgia`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
            className="h-[320px] w-full sm:h-[420px]"
          />
        </div>

        <p className="mt-6 text-[1.05rem] text-ink/80">
          Call ahead and someone will meet you:{" "}
          <Phone className="underline decoration-rose underline-offset-4" fallback="call the church" />
        </p>
      </section>

      <section className="border-t-2 border-ink/15" data-reveal>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:items-center">
          <img
            src="/photos/welcome-from-the-pulpit.jpg"
            alt="A woman in white waves and smiles from the pulpit while a man in a dark suit laughs into a microphone, the banner behind them."
            className="aspect-[4/3] w-full rounded-sm object-cover"
            width={1600}
            height={1200}
          />
          <div>
            <h2 className="display text-[clamp(1.8rem,5vw,2.8rem)] text-ink">What to expect</h2>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
              One room, cream walls, a chandelier, and the banner on the wall. Singing starts things off — often{" "}
              {pastor.called} herself. Then the Word, then prayer. Nobody will put you on the spot.
            </p>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
              Come as you are. Some dress up, some don’t.
            </p>
            <Link
              href="/contact"
              className="display mt-6 inline-block text-[20px] text-rose-deep underline underline-offset-[6px]"
            >
              Tell us you’re coming
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
