import Link from "next/link";
import Phone from "./Phone";
import VisitorCounter from "./VisitorCounter";
import { church, nav, pastor } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-24 border-t-[6px] border-gold bg-ink text-cream">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="display text-[clamp(1.5rem,5vw,2.6rem)] text-cream">We Have Come This Far By Faith</p>
        <p className="mt-2 max-w-xl text-cream/70">
          {church.name} · {church.tagline} · Founded {church.founded}
        </p>

        <div className="mt-10 grid gap-10 sm:grid-cols-3">
          <div>
            <h2 className="display text-[19px] text-gold">Find us</h2>
            <p className="mt-2 text-cream/80">
              <span className="time">{church.streetNumber}</span> {church.street}
              <br />
              {church.city}, {church.stateCode} <span className="time">{church.zip}</span>
            </p>
            <p className="mt-2 text-cream/80">
              <Phone className="underline decoration-rose underline-offset-4" fallback="Call the church" />
            </p>
          </div>

          <div>
            <h2 className="display text-[19px] text-gold">Pages</h2>
            <ul className="mt-2 space-y-1">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-cream/80 underline decoration-rose underline-offset-4 hover:text-cream">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="display text-[19px] text-gold">Follow along</h2>
            <ul className="mt-2 space-y-1">
              <li>
                <a href={church.facebook} className="text-cream/80 underline decoration-rose underline-offset-4 hover:text-cream">
                  Facebook
                </a>
              </li>
              <li>
                <a href={church.instagram} className="text-cream/80 underline decoration-rose underline-offset-4 hover:text-cream">
                  Instagram · {church.instagramHandle}
                </a>
              </li>
              <li>
                <a href={church.youtube} className="text-cream/80 underline decoration-rose underline-offset-4 hover:text-cream">
                  YouTube
                </a>
              </li>
              <li>
                <a href={church.podcast} className="text-cream/80 underline decoration-rose underline-offset-4 hover:text-cream">
                  Podcast
                </a>
              </li>
              <li>
                <Link href="/contact" className="text-cream/80 underline decoration-rose underline-offset-4 hover:text-cream">
                  Send a prayer request
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-cream/15 pt-6 text-sm text-cream/55">
          <p>
            {pastor.styled}, Pastor · {church.name}, {church.city}, {church.state}
          </p>
          <VisitorCounter />
          <a href="https://www.elijahdesent.com" className="underline-offset-4 hover:text-cream/80 hover:underline">
            Church website development by Elijah Desent
          </a>
        </div>
      </div>
    </footer>
  );
}
