import type { Metadata } from "next";
import { church, tiktokYouTubeTrailers } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "The Bible Uncovered Trailers | Christ Over Everything Ministry" },
  description:
    "Watch the official Bible Uncovered Episode 2 trailers from Christ Over Everything Ministry and continue to the full work on YouTube.",
  openGraph: {
    type: "website",
    siteName: "Christ Over Everything Ministry",
    title: "The Bible Uncovered Trailers | Christ Over Everything Ministry",
    description:
      "Watch the official Bible Uncovered Episode 2 trailers and continue to the full work on YouTube.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Christ Over Everything Ministry" }],
  },
};

export default function TrailersPage() {
  return (
    <>
      <section className="wall px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <p className="display text-[15px] tracking-[0.22em] text-rose-deep">
            THE BIBLE UNCOVERED
          </p>
          <h1 className="display mt-3 text-[clamp(2.6rem,9vw,5.5rem)] text-ink">
            Watch the trailers
          </h1>
          <p className="mt-5 max-w-2xl text-[1.1rem] leading-relaxed text-ink/80">
            Start here, then continue to the full Episode 2 on the ministry&apos;s
            YouTube channel. Tap play in either player, or open the exact video
            directly on YouTube.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          {tiktokYouTubeTrailers.map((trailer) => (
            <article
              key={trailer.id}
              className="overflow-hidden rounded-sm border-t-[6px] border-gold bg-ink shadow-[0_18px_40px_-22px_rgba(40,8,12,0.8)]"
            >
              <div className="aspect-video w-full bg-black">
                <iframe
                  title={trailer.title}
                  src={`https://www.youtube.com/embed/${trailer.id}?autoplay=0&rel=0&modestbranding=1`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="block h-full w-full"
                />
              </div>
              <div className="p-6 sm:p-8">
                <p className="display text-[13px] tracking-[0.18em] text-gold-soft">
                  EPISODE 2 · THE KING WHO FEARED A BABY
                </p>
                <h2 className="mt-3 text-[clamp(1.45rem,4vw,2.2rem)] font-bold leading-tight text-cream">
                  {trailer.title}
                </h2>
                <p className="mt-4 text-cream/75">{trailer.note}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={`https://www.youtube.com/watch?v=${trailer.id}&utm_source=tiktok&utm_medium=social&utm_campaign=${trailer.campaign}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="display rounded-sm bg-gold px-6 py-3 text-[18px] text-maroon transition-colors hover:bg-cream"
                  >
                    Watch on YouTube
                  </a>
                  <a
                    href={`https://www.youtube.com/watch?v=${trailer.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="display rounded-sm border-2 border-cream/50 px-6 py-3 text-[18px] text-cream transition-colors hover:border-gold hover:text-gold"
                  >
                    Open direct link
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-16 border-l-4 border-gold pl-5 text-[1.05rem] leading-relaxed text-ink/75">
          <p>
            Coming from TikTok? Watch the full trailer here, then continue watching
            on YouTube. TikTok views and YouTube views are tracked separately; only
            playback on YouTube contributes to YouTube views and watch time.
          </p>
          <a
            href={church.youtube}
            className="mt-4 inline-block font-semibold text-rose-deep underline decoration-rose underline-offset-4"
          >
            Visit the ministry&apos;s YouTube channel
          </a>
        </section>
      </main>
    </>
  );
}
