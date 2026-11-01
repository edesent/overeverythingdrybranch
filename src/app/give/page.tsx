import type { Metadata } from "next";
import Link from "next/link";
import Phone from "@/components/Phone";
import { church, giving } from "@/lib/site";

export const metadata: Metadata = {
  title: "Giving",
  description: `How to give to ${church.name} in ${church.city}, Georgia.`,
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
        {giving.url ? (
          <>
            <a
              href={giving.url}
              className="display inline-block rounded-sm bg-rose-deep px-9 py-4 text-[24px] text-cream transition-colors hover:bg-ink"
            >
              {giving.label}
            </a>
            {giving.note && (
              <p className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-ink/80">{giving.note}</p>
            )}
          </>
        ) : (
          <>
            <h2 className="display text-[clamp(1.8rem,5vw,2.8rem)] text-ink">In the service</h2>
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
              <h2 className="display text-[clamp(1.5rem,4vw,2.1rem)] text-ink">Online giving</h2>
              <p className="mt-3 text-[1.05rem] leading-relaxed text-ink/80">
                The church doesn’t have an online giving account yet. Cash App, Givelify and Tithe.ly are all free to
                open and the money goes straight into the church’s own bank account — we can help set one up.
              </p>
              <p className="mt-3 text-[1.05rem] leading-relaxed text-ink/80">
                Once it’s open, a Give button appears right here, on the home page, and in the menu.
              </p>
              <Link
                href="/contact"
                className="display mt-5 inline-block rounded-sm bg-rose-deep px-7 py-3 text-[20px] text-cream transition-colors hover:bg-ink"
              >
                Ask about setting it up
              </Link>
            </div>
          </>
        )}

        <p className="mt-12 text-[1.05rem] text-ink/75">
          Questions about giving? <Phone className="underline decoration-rose underline-offset-4" fallback="Call the church" />
        </p>
      </section>
    </>
  );
}
