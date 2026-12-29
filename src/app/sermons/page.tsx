import type { Metadata } from "next";
import FacebookVideo from "@/components/FacebookVideo";
import { VideoButton } from "@/components/VideoLightbox";
import { church, pastor, sermons, type Sermon } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Sermons by Pastor Dee | Christ Over Everything Ministry" },
  description: "Watch Pastor Dee's sermons and teachings from Christ Over Everything Ministry — start with Start Here on YouTube, Dry Branch, Georgia.",
  openGraph: {
    type: "website",
    siteName: "Christ Over Everything Ministry",
    title: "Sermons by Pastor Dee | Christ Over Everything Ministry",
    description: "Watch Pastor Dee's sermons and teachings from Christ Over Everything Ministry — start with Start Here on YouTube, Dry Branch, Georgia.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Christ Over Everything Ministry, Dry Branch, Georgia" }],
  },
};

export default function SermonsPage() {
  const here = sermons.filter((s) => s.here);
  const away = sermons.filter((s) => !s.here && !s.more);
  const more = sermons.filter((s) => s.more);
  if (!sermons.some((s) => s.id === "dk8io5rWbyk")) {
    more.push({
      id: "dk8io5rWbyk",
      title: "The Bible Uncovered · Episode 3",
      note: "The Three Wise Men — What the Bible Never Said",
      more: true,
    });
  }

  return (
    <>
      <section className="wall px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h1 className="display text-[clamp(2.6rem,9vw,5.5rem)] text-ink">Sermons</h1>
          <p className="mt-5 max-w-2xl text-[1.1rem] leading-relaxed text-ink/80">
            {pastor.styled} — {pastor.called} — preaches at Christ Over Everything and as a guest across middle Georgia.
            Every one is from the ministry’s own YouTube channel or Facebook page, under the titles she gave it — choose a video,
            then press Play in the player. You can also watch directly on YouTube.
          </p>
          <a href="https://www.youtube.com/playlist?list=PLMqRcRnVtZ1k" className="display mt-6 inline-block rounded-sm bg-rose-deep px-7 py-3 text-[20px] text-cream transition-colors hover:bg-ink">
            Start Here on YouTube
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6" data-reveal>
        <h2 className="display text-[clamp(1.6rem,4.4vw,2.4rem)] text-rose-deep">In this house</h2>
        <List items={here} />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6" data-reveal>
        <h2 className="display mt-10 text-[clamp(1.6rem,4.4vw,2.4rem)] text-rose-deep">Preaching away</h2>
        <List items={away} />
      </section>

      {more.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6" data-reveal>
          <h2 className="display mt-10 text-[clamp(1.6rem,4.4vw,2.4rem)] text-rose-deep">More to watch</h2>
          <List items={more} />
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <p className="border-l-4 border-gold pl-4 text-[1.05rem] leading-relaxed text-ink/75">
          New sermons go up on{" "}
          <a href={church.youtube} className="underline decoration-rose underline-offset-4">
            the ministry’s YouTube channel
          </a>{" "}
          first — subscribe there and you’ll hear about them as soon as they’re posted.
        </p>
      </section>
    </>
  );
}

// Keep the episode/edition typography local to these public Sermons cards.
const documentaryLabels: Record<string, Pick<Sermon, "title" | "note">> = {
  "6_mzKWj9p6c": { title: "The Bible Uncovered · Episode 1 (a)", note: "Enhanced Edition · 400 Years of Silence" },
  si33cIMXAYI: { title: "The Bible Uncovered · Episode 1", note: "400 Years of Silence · Original Edition" },
  QcayVjsVTiY: { title: "The Bible Uncovered · Episode 2", note: "The King Who Feared a Baby" },
};

function List({ items }: { items: Sermon[] }) {
  return (
    <ul className="mt-6 grid gap-x-6 gap-y-10 border-t-4 border-gold pt-8 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => ({ ...item, ...documentaryLabels[item.id] })).map((s) => (
        <li key={s.id}>
          {s.facebook ? <FacebookVideo href={s.facebook} title={s.title} /> : <SermonCard id={s.id} title={s.title} />}
          {s.title.startsWith("The Bible Uncovered") ? (
            <>
              <h3 className="mt-4 text-xl font-bold leading-tight text-ink">{s.title}</h3>
              {s.note && <p className="mt-1 text-lg font-semibold leading-snug text-rose-deep">{s.note}</p>}
            </>
          ) : (
            <>
              <h3 className="bill-line mt-4 text-[clamp(1.35rem,3.6vw,1.75rem)] text-ink">{s.title}</h3>
              {s.note && <p className="mt-1 text-xs uppercase tracking-[0.14em] text-rose-deep/80">{s.note}</p>}
            </>
          )}
          {s.id === "dk8io5rWbyk" && (
            <a className="mt-2 inline-block font-semibold text-rose-deep underline" href="https://www.youtube.com/channel/UCXqdzPWeo4ojTJxz3jiJ7Vg?sub_confirmation=1">
              Subscribe to Christ Over Everything Ministry on YouTube
            </a>
          )}
          {s.disclaimer && (
            <p className="mt-2 border-l-4 border-gold pl-3 text-sm leading-relaxed text-ink/70">{s.disclaimer}</p>
          )}
        </li>
      ))}
    </ul>
  );
}

// Keep all controls outside the artwork, even when hovering or using a phone.
function SermonCard({ id, title }: Pick<Sermon, "id" | "title">) {
  return (
    <div className="overflow-hidden rounded-sm bg-ink">
      <VideoButton
        id={id}
        title={title}
        autoplay={false}
        playbackHelp
        className="group block w-full focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-gold"
      >
        <img
          src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
          alt=""
          width={480}
          height={360}
          loading="lazy"
          className="block aspect-video h-auto w-full object-cover"
        />
        <span className="flex min-h-11 items-center justify-center gap-2 border-t-2 border-gold bg-rose-deep px-3 py-2 font-semibold text-cream group-hover:bg-maroon">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-gold" aria-hidden="true">
            <path d="M7 4.5v15l12.5-7.5z" />
          </svg>
          Play here
        </span>
      </VideoButton>
      <a
        href={`https://www.youtube.com/watch?v=${id}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Watch on YouTube: ${title}`}
        className="flex min-h-11 items-center justify-center px-3 py-2 text-sm font-semibold text-cream underline underline-offset-4 hover:text-gold focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-gold"
      >
        Watch on YouTube
      </a>
    </div>
  );
}
