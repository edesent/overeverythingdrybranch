import type { Metadata } from "next";
import Phone from "@/components/Phone";
import { ContactForm, PrayerForm } from "@/components/Forms";
import { church, pastor } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Contact & Prayer Requests | Christ Over Everything Ministry" },
  description: "Send a prayer request or message to Pastor Dee and Christ Over Everything Ministry, Dry Branch, Georgia. We would love to hear from you.",
  openGraph: {
    type: "website",
    siteName: "Christ Over Everything Ministry",
    title: "Contact & Prayer Requests | Christ Over Everything Ministry",
    description: "Send a prayer request or message to Pastor Dee and Christ Over Everything Ministry, Dry Branch, Georgia. We would love to hear from you.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Christ Over Everything Ministry, Dry Branch, Georgia" }],
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="wall px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h1 className="display text-[clamp(2.6rem,9vw,5.5rem)] text-ink">Get in touch</h1>
          <p className="mt-5 max-w-2xl text-[1.15rem] leading-relaxed text-ink/80">
            {pastor.called} reads these herself. Call the church any time:{" "}
            <Phone className="underline decoration-rose underline-offset-4" fallback="call the church" />
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6" data-reveal>
        <h2 className="display text-[clamp(1.8rem,5vw,2.8rem)] text-ink">Prayer request</h2>
        <p className="mt-3 mb-8 text-[1.05rem] leading-relaxed text-ink/75">
          Nothing is too small. If you would rather it stayed with the pastor, tick the box.
        </p>
        <PrayerForm />
      </section>

      <section className="border-t-2 border-ink/15" data-reveal>
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <h2 className="display text-[clamp(1.8rem,5vw,2.8rem)] text-ink">Send a message</h2>
          <p className="mt-3 mb-8 text-[1.05rem] leading-relaxed text-ink/75">
            Questions about Sunday, the revival, or giving.
          </p>
          <ContactForm />
        </div>
      </section>

      <section className="border-t-2 border-ink/15" data-reveal>
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <h2 className="display text-[clamp(1.6rem,4.4vw,2.3rem)] text-ink">By post</h2>
          <p className="time mt-4 text-[1.1rem] leading-relaxed text-ink/85">
            {church.name}
            <br />
            {church.streetNumber} {church.street}
            <br />
            {church.city}, {church.stateCode} {church.zip}
          </p>
          <p className="mt-6 text-[1.05rem] text-ink/80">
            You can also find the ministry on{" "}
            <a href={church.facebook} className="underline decoration-rose underline-offset-4">
              Facebook
            </a>
            {", "}
            <a href={church.instagram} className="underline decoration-rose underline-offset-4">
              Instagram ({church.instagramHandle})
            </a>{" "}
            and{" "}
            <a href={church.youtube} className="underline decoration-rose underline-offset-4">
              YouTube
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
