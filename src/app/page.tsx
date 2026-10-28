import Link from "next/link";
import Image from "next/image";
import Banner from "@/components/Banner";
import Phone from "@/components/Phone";
import { church, events, pastor, scheduleConfirmed, sermons, services } from "@/lib/site";
import { eventsOn, fmtDay, fmtTime, nowInChurch } from "@/lib/schedule";

/**
 * The home page is their banner.
 *
 * Everything Pastor Dee asked the grant form for sits directly underneath it,
 * in the order she gave them: the revival that is coming up, her sermons,
 * and giving.
 */
export default function Home() {
  const today = nowInChurch().date;
  // The revival disappears from the page by itself the day after it ends.
  const revival =
    eventsOn(today)[0] ?? events.filter((e) => e.endsOn >= today).sort((a, b) => a.start.localeCompare(b.start))[0];
  const featured = sermons.slice(0, 6);

  return (
    <>
      {/* ── The banner, the way it hangs on their wall ───────────────── */}
      <section className="wall px-4 pb-16 pt-12 sm:px-6 sm:pt-16">
        <Banner />

        <Image
          src="/photos/christ-over-everything-logo.webp"
          alt="Christ Over Everything Ministry logo with a cross, flames, an eagle and an open Bible"
          width={896}
          height={900}
          priority
          className="mx-auto mt-10 h-36 w-36 rounded-full object-cover shadow-[0_12px_32px_rgba(46,30,35,0.16)] sm:h-44 sm:w-44"
        />

        <div className="mx-auto mt-9 max-w-2xl text-center">
          <p className="text-[clamp(1.05rem,2.6vw,1.3rem)] leading-relaxed text-ink/85">
            A small church in {church.city}, Georgia. {pastor.styled} — everyone calls her {pastor.called} — started
            it in {church.founded}, and built it, in her words, on the concept of service.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/visit"
              className="display rounded-sm bg-rose-deep px-7 py-3 text-[20px] text-cream transition-colors hover:bg-ink"
            >
              Come and worship
            </Link>
            <Link
              href="/sermons"
              className="display rounded-sm border-2 border-ink/25 px-7 py-3 text-[20px] text-ink transition-colors hover:border-rose-deep hover:text-rose-deep"
            >
              Hear a sermon
            </Link>
          </div>
        </div>
      </section>

      {/* ── What's coming up: the End of Year Revival ────────────────── */}
      {revival && (
        <section className="bg-rose-deep text-cream">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16" data-reveal>
            <p className="display text-[15px] tracking-[0.22em] text-cream/70">COMING UP</p>
            <h2 className="display mt-3 text-[clamp(2.4rem,8vw,5rem)] text-cream">{revival.title}</h2>
            <p className="time mt-4 text-[clamp(1.15rem,3.6vw,1.75rem)] text-cream">
              {fmtDay(revival.start)}
              {revival.time24 ? ` · ${fmtTime(revival.time24)}` : ""}
            </p>
            {revival.when && <p className="mt-1 text-cream/70">{revival.when}</p>}
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-cream/85">{revival.summary}</p>
            <Link
              href="/revival"
              className="display mt-8 inline-block rounded-sm bg-cream px-7 py-3 text-[20px] text-rose-deep transition-colors hover:bg-rose hover:text-cream"
            >
              Revival details
            </Link>
          </div>
        </section>
      )}

      {/* ── Sermons, under her own titles ────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6" data-reveal>
        <h2 className="display text-[clamp(2rem,6vw,3.4rem)] text-ink">Hear {pastor.called} preach</h2>
        <p className="mt-3 max-w-2xl text-[1.05rem] leading-relaxed text-ink/75">
          Every sermon she has put up, under the titles she gave them. They play on the ministry’s YouTube channel.
        </p>

        <ul className="mt-10 border-t-2 border-ink/15">
          {featured.map((s) => (
            <li key={s.id} className="border-b border-ink/15">
              <a
                href={`https://www.youtube.com/watch?v=${s.id}`}
                className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5 transition-colors hover:bg-ink/[0.04]"
              >
                <span className="bill-line text-[clamp(1.5rem,4.6vw,2.5rem)] text-ink transition-colors group-hover:text-rose-deep">
                  {s.title}
                </span>
                <span className="text-sm uppercase tracking-[0.14em] text-ink/50">{s.note || "Watch"}</span>
              </a>
            </li>
          ))}
        </ul>

        <Link href="/sermons" className="display mt-8 inline-block text-[20px] text-rose-deep underline underline-offset-[6px]">
          All {sermons.length} sermons
        </Link>
      </section>

      {/* ── Their room ───────────────────────────────────────────────── */}
      <section data-reveal>
        <figure>
          <img
            src="/photos/revival-sanctuary.jpg"
            alt="Revival night at Christ Over Everything: a guest preacher at the pulpit with members of the church standing behind him, a musician at the keyboard, and the ministry's banner on the wall."
            className="h-[42vh] min-h-[280px] w-full object-cover sm:h-[58vh]"
            width={1280}
            height={720}
          />
          <figcaption className="mx-auto max-w-6xl px-4 py-4 text-sm text-ink/60 sm:px-6">
            Revival night at Christ Over Everything, under the banner.
          </figcaption>
        </figure>
      </section>

      {/* ── Giving + the pantry ──────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-14 md:grid-cols-2">
          <div data-reveal>
            <h2 className="display text-[clamp(1.9rem,5.2vw,3rem)] text-ink">Giving</h2>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
              Offerings are received in the service, and you can mail a gift to {church.streetNumber} {church.street},{" "}
              {church.city}, {church.stateCode} <span className="time">{church.zip}</span>.
            </p>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
              There is no online giving account yet. When the church is ready to set one up, this page is where it
              goes — one button, and gifts land in the church’s own account.
            </p>
            <Link href="/give" className="display mt-6 inline-block text-[20px] text-rose-deep underline underline-offset-[6px]">
              How to give
            </Link>
          </div>

          <div data-reveal>
            <h2 className="display text-[clamp(1.9rem,5.2vw,3rem)] text-ink">The food pantry</h2>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
              The ministry was built, as their own words put it, by people “always looking for ways to better reach
              those in the community.” The pantry is part of that.
            </p>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
              We don’t have the pantry day and hours yet — send them over and they will show up here, and on the
              calendar, by themselves.
            </p>
            <Link href="/contact" className="display mt-6 inline-block text-[20px] text-rose-deep underline underline-offset-[6px]">
              Ask about the pantry
            </Link>
          </div>
        </div>
      </section>

      {/* ── When we gather ───────────────────────────────────────────── */}
      <section className="border-y-2 border-ink/15 bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6" data-reveal>
          <h2 className="display text-[clamp(1.9rem,5.2vw,3rem)] text-ink">When we gather</h2>
          <ul className="mt-8 space-y-5">
            {services.map((s) => (
              <li key={s.id} className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="display text-[clamp(1.3rem,3.6vw,1.9rem)] text-ink">{s.name}</span>
                <span className="time text-[clamp(1.05rem,3vw,1.4rem)] text-rose-deep">
                  {s.rule} · {fmtTime(s.time24)}
                </span>
              </li>
            ))}
          </ul>

          {!scheduleConfirmed && (
            <p className="mt-8 max-w-xl border-l-4 border-rose pl-4 text-[1.02rem] leading-relaxed text-ink/75">
              These times still need confirming — please <Phone className="underline decoration-rose underline-offset-4" fallback="call the church" /> before
              you come, and we will set them right here.
            </p>
          )}

          <Link href="/visit" className="display mt-8 inline-block text-[20px] text-rose-deep underline underline-offset-[6px]">
            Plan a visit
          </Link>
        </div>
      </section>
    </>
  );
}
