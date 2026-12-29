import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Banner from "@/components/Banner";
import Phone from "@/components/Phone";
import SermonPlayer from "@/components/SermonPlayer";
import { VideoButton } from "@/components/VideoLightbox";
import {
  church,
  events,
  heroPhoto,
  heroPoster,
  latestShort,
  pastor,
  restorationProject,
  scheduleConfirmed,
  sermons,
  services,
} from "@/lib/site";
import { eventsOn, fmtDay, fmtTime, nowInChurch } from "@/lib/schedule";

export const metadata: Metadata = {
  title: { absolute: "Christ Over Everything Ministry | Dry Branch, Georgia" },
  description: "Worship Sundays 10am in Dry Branch. Hear Pastor Dee, watch sermons, and support The Restoration Project — Strong Minds, Strong Hearts youth curriculum, piloting in Macon.",
  openGraph: {
    type: "website",
    siteName: "Christ Over Everything Ministry",
    title: "Christ Over Everything Ministry | Dry Branch, Georgia",
    description: "Worship Sundays 10am in Dry Branch. Hear Pastor Dee, watch sermons, and support The Restoration Project — Strong Minds, Strong Hearts youth curriculum, piloting in Macon.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Christ Over Everything Ministry, Dry Branch, Georgia" }],
  },
};

/**
 * The home page opens on the church building beside their banner — Pastor
 * Dee asked for "a combination of both the banner and the church".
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
  const spotlight = sermons.filter((sermon) => sermon.feature && !sermon.facebook);
  const featured = [
    ...spotlight,
    ...sermons.filter((sermon) => sermon.id !== heroPoster.videoId && !sermon.facebook && !sermon.more).slice(0, 6),
  ];

  return (
    <>
      {/* ── The church, and the banner the way it hangs on their wall ── */}
      <section className="relative isolate overflow-hidden bg-maroon">
        <img
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          width={heroPhoto.width}
          height={heroPhoto.height}
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          style={{ objectPosition: heroPhoto.position }}
        />
        <div className="hero-veil absolute inset-0 -z-10" />

        {/* Below xl the banner sits at the top so the church porch shows below it; from xl it moves left of the porch. */}
        <div className="mx-auto flex min-h-[560px] max-w-6xl items-start justify-center px-4 pb-16 pt-8 sm:min-h-[780px] sm:px-6 sm:pt-12 xl:min-h-[620px] xl:items-center xl:justify-start xl:py-20">
          <div className="w-full max-w-[560px]">
            <Banner />
            <p className="display mt-6 text-center text-[15px] tracking-[0.24em] text-gold-soft sm:text-[17px]">
              {church.city.toUpperCase()}, {church.state.toUpperCase()} · SINCE {church.founded.split(" ")[1]}
            </p>
          </div>
        </div>
      </section>

      {/* ── A word from Pastor Dee ───────────────────────────────────── */}
      <section className="bg-[linear-gradient(180deg,var(--gold-soft)_0%,var(--paper)_100%)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
          <figure className="relative mx-auto w-full max-w-[340px] md:max-w-[380px]" data-reveal>
            <img
              src={pastor.fullLength.src}
              alt={pastor.fullLength.alt}
              width={pastor.fullLength.width}
              height={pastor.fullLength.height}
              className="w-full rounded-sm shadow-[0_24px_50px_-20px_rgba(61,24,56,0.7)] ring-4 ring-gold"
            />
            <Image
              src="/photos/christ-over-everything-logo.webp"
              alt=""
              width={896}
              height={900}
              className="absolute -bottom-7 right-2 h-24 w-24 rounded-full object-cover shadow-[0_12px_28px_rgba(155,29,36,0.35)] sm:h-28 sm:w-28 md:-right-7"
            />
          </figure>

          <div data-reveal>
            <p className="display text-[15px] tracking-[0.22em] text-rose-deep sm:text-[17px]">
              A word from {pastor.called}
            </p>
            <h2 className="display mt-3 text-[clamp(2.3rem,6.4vw,4rem)] text-ink">Come worship with us</h2>
            <div className="mt-6 space-y-4 text-[clamp(1.05rem,2.4vw,1.2rem)] leading-relaxed text-ink/85">
              {pastor.invitation.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="display mt-7 text-[clamp(1.8rem,4.4vw,2.4rem)] text-rose-deep">{pastor.called}</p>
            <p className="text-sm text-ink/60">
              {pastor.styled}, founder and pastor of {church.name}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/visit"
                className="display rounded-sm bg-rose-deep px-7 py-3 text-[20px] text-cream shadow-[0_8px_20px_-10px_rgba(155,29,36,0.8)] transition-colors hover:bg-maroon"
              >
                Plan your visit
              </Link>
              <a
                href={church.youtube}
                className="display inline-flex items-center gap-2 rounded-sm bg-gold px-7 py-3 text-[20px] text-maroon shadow-[0_8px_20px_-10px_rgba(160,110,20,0.8)] transition-colors hover:bg-flame hover:text-cream"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6z" />
                </svg>
                Watch on YouTube
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── What's coming up: the End of Year Revival ────────────────── */}
      {revival && (
        <section className="fire text-cream">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20" data-reveal>
            <p className="display text-[15px] tracking-[0.22em] text-gold-soft">COMING UP</p>
            <h2 className="display mt-3 text-[clamp(2.4rem,8vw,5rem)] text-cream">{revival.title}</h2>
            <p className="time mt-4 text-[clamp(1.15rem,3.6vw,1.75rem)] text-cream">
              {fmtDay(revival.start)}
              {revival.time24 ? ` · ${fmtTime(revival.time24)}` : ""}
            </p>
            {revival.when && <p className="mt-1 text-cream/70">{revival.when}</p>}
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-cream/85">{revival.summary}</p>
            <Link
              href="/revival"
              className="display mt-8 inline-block rounded-sm bg-gold px-7 py-3 text-[20px] text-maroon transition-colors hover:bg-cream"
            >
              Revival details
            </Link>
          </div>
        </section>
      )}

      {/* ── Sermons, playing right here ─────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6" data-reveal>
        <h2 className="display text-[clamp(2rem,6vw,3.4rem)] text-ink">Hear {pastor.called} preach</h2>
        <p className="mt-3 max-w-2xl text-[1.05rem] leading-relaxed text-ink/75">
          Straight from the ministry’s YouTube channel, under the titles she gave them. Tap one and it plays here.
        </p>

        <div className="mt-10">
          <SermonPlayer items={featured} />
        </div>

        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          <Link href="/sermons" className="display text-[20px] text-rose-deep underline underline-offset-[6px]">
            All {sermons.length} sermons
          </Link>
          <a href={church.youtube} className="display text-[20px] text-rose-deep underline underline-offset-[6px]">
            Subscribe on YouTube
          </a>
        </div>
      </section>

      {/* ── Recent happenings: past event + Pastor Dee's new clip ───── */}
      <section className="bg-gold-soft px-4 py-16 sm:px-6 sm:py-20" data-reveal>
        <div className="mx-auto max-w-6xl">
          <p className="display text-[15px] tracking-[0.22em] text-rose-deep">FROM THE MINISTRY</p>
          <h2 className="display mt-3 text-[clamp(2rem,6vw,3.4rem)] text-ink">Recent happenings</h2>

          <div className="mt-10 grid items-start gap-10 md:grid-cols-2 md:gap-14">
            <article>
              <VideoButton
                id={latestShort.id}
                title={latestShort.title}
                aspect="portrait"
                className="group relative mx-auto block aspect-[9/16] w-full max-w-[300px] overflow-hidden rounded-sm bg-ink ring-4 ring-gold"
              >
                <img
                  src={`https://i.ytimg.com/vi/${latestShort.id}/hq2.jpg`}
                  alt=""
                  width={480}
                  height={360}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(40,8,12,0.6)_100%)]" />
                <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-rose-deep shadow-[0_10px_30px_-6px_rgba(20,4,8,0.8)] ring-4 ring-gold transition-colors group-hover:bg-flame">
                  <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-cream" aria-hidden="true">
                    <path d="M7 4.5v15l12.5-7.5z" />
                  </svg>
                </span>
              </VideoButton>
              <h3 className="bill-line mt-6 text-[clamp(1.6rem,4vw,2.2rem)] text-ink">{latestShort.title}</h3>
              <p className="mt-2 text-ink/70">{latestShort.note}</p>
            </article>

            <article>
              <VideoButton id={heroPoster.videoId} title={heroPoster.caption} className="group block w-full text-left">
                <img
                  src={heroPoster.src}
                  alt={heroPoster.alt}
                  width={heroPoster.width}
                  height={heroPoster.height}
                  loading="lazy"
                  className="mx-auto w-full max-w-[380px] rounded-sm shadow-[0_24px_50px_-20px_rgba(61,24,56,0.7)] ring-4 ring-gold transition-transform duration-500 group-hover:-translate-y-1"
                />
                <span className="display mt-6 block text-[14px] tracking-[0.18em] text-rose-deep">
                  PAST EVENT · OCTOBER 28, 2026
                </span>
                <span className="bill-line mt-2 block text-[clamp(1.6rem,4vw,2.2rem)] text-ink">
                  The City &amp; the Church
                </span>
                <span className="display mt-3 block text-[19px] text-rose-deep underline underline-offset-[6px]">
                  {heroPoster.caption}
                </span>
              </VideoButton>
            </article>
          </div>
        </div>
      </section>

      {/* ── A glimpse of Pastor Dee's 7th Pastoral Anniversary ───────── */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6" data-reveal>
        <h2 className="display text-[clamp(2rem,6vw,3.4rem)] text-ink">A glimpse of Pastor Dee’s 7th Pastoral Anniversary</h2>
        <p className="time mt-2 text-[1.05rem] text-ink/70">September 13–15, 2026</p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-6">
          <img
            src="/photos/sunday-in-white.jpg"
            alt="The women of the church dressed in white with red flowers pinned on, standing on the platform under the banner while a woman in white speaks at the clear pulpit."
            width={1600}
            height={1200}
            loading="lazy"
            className="col-span-2 aspect-[4/3] w-full rounded-sm object-cover ring-4 ring-gold md:col-span-4 md:row-span-2 md:aspect-auto md:h-full"
          />
          <img
            src="/photos/welcome-from-the-pulpit.jpg"
            alt="A woman in white waves and smiles from the pulpit while a man in a dark suit laughs into a microphone, the banner behind them."
            width={1600}
            height={1200}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-sm object-cover md:col-span-2"
          />
          <img
            src="/photos/men-leading-worship.jpg"
            alt="Three men of the church standing in front of the communion table, singing, under the banner We Have Come This Far By Faith."
            width={1600}
            height={1200}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-sm object-cover md:col-span-2"
          />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:gap-4 md:grid-cols-5">
          <img
            src="/photos/a-song-from-the-pulpit.jpg"
            alt="A young man in a three-piece suit with a white flower on his lapel singing into a microphone beside the pulpit."
            width={1600}
            height={900}
            loading="lazy"
            className="aspect-video w-full rounded-sm object-cover md:col-span-2"
          />
          <img
            src="/photos/revival-sanctuary.jpg"
            alt="Revival night at Christ Over Everything: a guest preacher at the pulpit with members of the church standing behind him, a musician at the keyboard, and the ministry's banner on the wall."
            width={1280}
            height={720}
            loading="lazy"
            className="aspect-video w-full rounded-sm object-cover md:col-span-2"
          />
          {/* Sent by Pastor Dee, 6 Nov 2026. Absolutely placed so the portrait takes the row's height instead of setting it. */}
          <div className="relative col-span-2 aspect-[4/3] md:col-span-1 md:aspect-auto">
            <img
              src="/photos/pastor-cabiness.jpg"
              alt="Pastor Christopher Cabiness, in a blue suit, speaking into a microphone on the platform under the banner We Have Come This Far By Faith."
              width={909}
              height={1499}
              loading="lazy"
              className="absolute inset-0 h-full w-full rounded-sm object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* ── Giving ─────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-4 sm:px-6">
        <div className="mx-auto max-w-2xl rounded-sm border-t-[6px] border-gold bg-gold-soft p-7 sm:p-10" data-reveal>
          <h2 className="display text-[clamp(1.9rem,5.2vw,3rem)] text-ink">Giving</h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
            Offerings are received in the service, and you can mail a gift to {church.streetNumber} {church.street},{" "}
            {church.city}, {church.stateCode} <span className="time">{church.zip}</span>.
          </p>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
            You can also give right now by Cash App — <span className="time">$ProphetessDee</span> — just note what
            you’d like your gift used toward.
          </p>
          <div className="mt-8 border-t-2 border-gold pt-6">
            <h3 className="display text-[clamp(1.6rem,4vw,2.4rem)] text-ink">The Restoration Project</h3>
            <h4 className="mt-2 text-xl font-semibold text-rose-deep">Strong Minds, Strong Hearts</h4>
            <p className="mt-3 text-[1.05rem] leading-relaxed text-ink/80">
              Support the youth curriculum of The Restoration Project, helping children build social, emotional and mental wellness as the program pilots in Macon.
            </p>
            <a href={restorationProject.url} className="display mt-5 inline-block rounded-sm bg-rose-deep px-7 py-3 text-[20px] text-cream transition-colors hover:bg-ink">
              Give securely on Zeffy
            </a>
          </div>
          <Link
            href="/give"
            className="display mt-6 inline-block text-[20px] text-rose-deep underline underline-offset-[6px]"
          >
            How to give
          </Link>
        </div>
      </section>

      {/* ── When we gather ───────────────────────────────────────────── */}
      <section className="-mb-24 bg-plum text-cream">
        <div
          className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center md:gap-14"
          data-reveal
        >
          <div>
            <h2 className="display text-[clamp(1.9rem,5.2vw,3rem)] text-cream">When we gather</h2>
            <ul className="mt-8 space-y-5">
              {services.map((s) => (
                <li key={s.id} className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="display text-[clamp(1.3rem,3.6vw,1.9rem)] text-cream">{s.name}</span>
                  <span className="time text-[clamp(1.05rem,3vw,1.4rem)] text-gold">
                    {s.rule} · {fmtTime(s.time24)}
                  </span>
                  {s.dialIn && (
                    <a
                      href={`tel:+1${s.dialIn.replace(/\D/g, "")}`}
                      className="time basis-full text-[1.35rem] text-cream underline decoration-gold underline-offset-4"
                    >
                      By phone · dial {s.dialIn}
                    </a>
                  )}
                </li>
              ))}
            </ul>

            {!scheduleConfirmed && (
              <p className="mt-8 max-w-xl border-l-4 border-gold pl-4 text-[1.02rem] leading-relaxed text-cream/80">
                These times still need confirming — please{" "}
                <Phone className="underline decoration-gold underline-offset-4" fallback="call the church" /> before you
                come, and we will set them right here.
              </p>
            )}

            <Link
              href="/visit"
              className="display mt-8 inline-block text-[20px] text-gold underline underline-offset-[6px]"
            >
              Plan a visit
            </Link>
          </div>

          <figure>
            <img
              src="/photos/church-exterior-building.jpg"
              alt="The church from Bullard Road: brick front, white columned porch and red steps, with the fellowship wing to the right."
              width={480}
              height={270}
              loading="lazy"
              className="mb-5 block aspect-[16/9] w-full rounded-sm border-2 border-gold/60 object-cover shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)] sm:aspect-[2/1]"
            />
            <div className="overflow-hidden rounded-sm border-2 border-gold/60 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)]">
              <iframe
                title={`Map of ${church.city}, Georgia`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(`${church.streetNumber} ${church.street}, ${church.city}, ${church.stateCode} ${church.zip}`)}&output=embed`}
                loading="lazy"
                className="block h-[240px] w-full sm:h-[280px]"
              />
            </div>
            <figcaption className="time mt-3 text-[1.02rem] text-cream/85">
              {church.streetNumber} {church.street}, {church.city}, {church.stateCode} {church.zip}
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
