import type { Metadata } from "next";
import { church, pastor, sermons } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sermons",
  description: `Sermons from ${pastor.styled} and guests at ${church.name}, ${church.city}, Georgia.`,
};

export default function SermonsPage() {
  const here = sermons.filter((s) => s.here);
  const away = sermons.filter((s) => !s.here);

  return (
    <>
      <section className="wall px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h1 className="display text-[clamp(2.6rem,9vw,5.5rem)] text-ink">Sermons</h1>
          <p className="mt-5 max-w-2xl text-[1.1rem] leading-relaxed text-ink/80">
            {pastor.styled} — {pastor.called} — preaches at Christ Over Everything and as a guest across middle
            Georgia. Everything here plays on the ministry’s own YouTube channel, under the titles she gave it.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-10 sm:px-6" data-reveal>
        <h2 className="display text-[clamp(1.6rem,4.4vw,2.4rem)] text-rose-deep">In this house</h2>
        <List items={here} />
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6" data-reveal>
        <h2 className="display mt-10 text-[clamp(1.6rem,4.4vw,2.4rem)] text-rose-deep">Preaching away</h2>
        <List items={away} />
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-24 sm:px-6">
        <p className="border-l-4 border-rose pl-4 text-[1.05rem] leading-relaxed text-ink/75">
          New sermons go up on{" "}
          <a href={church.youtube} className="underline decoration-rose underline-offset-4">
            the ministry’s YouTube channel
          </a>
          . Add the video’s id to <span className="time">sermons</span> in <span className="time">src/lib/site.ts</span>{" "}
          and it appears on this page and the home page.
        </p>
      </section>
    </>
  );
}

function List({ items }: { items: { id: string; title: string; note: string }[] }) {
  return (
    <ul className="mt-6 border-t-2 border-ink/15">
      {items.map((s) => (
        <li key={s.id} className="border-b border-ink/15">
          <a
            href={`https://www.youtube.com/watch?v=${s.id}`}
            className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5 transition-colors hover:bg-ink/[0.04]"
          >
            <span className="bill-line text-[clamp(1.4rem,4.4vw,2.3rem)] text-ink transition-colors group-hover:text-rose-deep">
              {s.title}
            </span>
            <span className="text-sm uppercase tracking-[0.14em] text-ink/50">{s.note || "Watch"}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
