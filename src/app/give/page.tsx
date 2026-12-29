import type { Metadata } from "next";
import Phone from "@/components/Phone";
import { church, giving, restorationProject } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Give | The Restoration Project — Christ Over Everything Ministry" },
  description: "Support The Restoration Project and Strong Minds, Strong Hearts youth curriculum. Give securely on Zeffy or Cash App to Christ Over Everything Ministry.",
  openGraph: {
    type: "website",
    siteName: "Christ Over Everything Ministry",
    title: "Give | The Restoration Project — Christ Over Everything Ministry",
    description: "Support The Restoration Project and Strong Minds, Strong Hearts youth curriculum. Give securely on Zeffy or Cash App to Christ Over Everything Ministry.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Christ Over Everything Ministry, Dry Branch, Georgia" }],
  },
};

export default function GivePage() {
  return (
    <>
      <section className="wall px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h1 className="display text-[clamp(2.6rem,9vw,5.5rem)] text-ink">Giving</h1>
          <p className="mt-5 max-w-2xl text-[1.15rem] leading-relaxed text-ink/80">
            Every gift goes to the work of this church in {church.city} — the services and the revival.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6" data-reveal>
        <h2 className="display text-[clamp(1.8rem,5vw,2.8rem)] text-ink">By Cash App</h2>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
          Send your gift to <span className="time">$ProphetessDee</span> on Cash App.
        </p>
        <a
          href={giving.url}
          className="display mt-5 inline-block rounded-sm bg-rose-deep px-9 py-4 text-[24px] text-cream transition-colors hover:bg-ink"
        >
          {giving.label}
        </a>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
          Please note what you’d like your offering used toward — for example the general offering or the revival.
        </p>

        <h2 className="display mt-12 text-[clamp(1.8rem,5vw,2.8rem)] text-ink">In the service</h2>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">
          The offering is received during worship. Cash or a cheque made out to Christ Over Everything Ministry.
        </p>

        <h2 className="display mt-12 text-[clamp(1.8rem,5vw,2.8rem)] text-ink">By mail</h2>
        <p className="time mt-4 text-[1.15rem] leading-relaxed text-ink/85">
          Christ Over Everything Ministry
          <br />
          {church.streetNumber} {church.street}
          <br />
          {church.city}, {church.stateCode} {church.zip}
        </p>

        <div className="mt-12 border-l-4 border-rose bg-cream p-6">
          <h2 className="display text-[clamp(1.5rem,4vw,2.1rem)] text-ink">The Restoration Project</h2>
          <h3 className="mt-2 text-xl font-semibold text-rose-deep">Strong Minds, Strong Hearts</h3>
          <p className="mt-3 text-[1.05rem] leading-relaxed text-ink/80">
            Support the youth curriculum of The Restoration Project, helping children build social, emotional and mental wellness as the program pilots in Macon. Give securely online through Zeffy.
          </p>
          <a
            href={restorationProject.url}
            className="display mt-5 inline-block rounded-sm bg-rose-deep px-9 py-4 text-[24px] text-cream transition-colors hover:bg-ink"
          >
            Give to {restorationProject.label}
          </a>
        </div>

        <p className="mt-12 text-[1.05rem] text-ink/75">
          Questions about giving? <Phone className="underline decoration-rose underline-offset-4" fallback="Call the church" />
        </p>
      </section>
    </>
  );
}
