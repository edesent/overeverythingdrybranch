import Link from "next/link";
import Phone from "./Phone";
import { church, nav, pastor } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-24 border-t-4 border-rose-deep bg-ink text-cream">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="display text-[clamp(1.5rem,5vw,2.6rem)] text-cream">We Have Come This Far By Faith</p>
        <p className="mt-2 max-w-xl text-cream/70">
          {church.name} · {church.tagline} · Founded {church.founded}
        </p>

        <div className="mt-10 grid gap-10 sm:grid-cols-3">
          <div>
            <h2 className="display text-[19px] text-rose">Find us</h2>
            <p className="mt-2 text-cream/80">
              {church.city}, {church.stateCode}
              <br />
              <span className="time">{church.poBox}</span>, {church.city}, {church.stateCode}{" "}
              <span className="time">{church.zip}</span>
            </p>
            <p className="mt-2 text-cream/80">
              <Phone className="underline decoration-rose underline-offset-4" fallback="Call the church" />
            </p>
          </div>

          <div>
            <h2 className="display text-[19px] text-rose">Pages</h2>
            <ul className="mt-2 space-y-1">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-cream/80 underline-offset-4 hover:underline">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="display text-[19px] text-rose">Follow along</h2>
            <ul className="mt-2 space-y-1">
              <li>
                <a href={church.facebook} className="text-cream/80 underline-offset-4 hover:underline">
                  Facebook
                </a>
              </li>
              <li>
                <a href={church.youtube} className="text-cream/80 underline-offset-4 hover:underline">
                  YouTube
                </a>
              </li>
              <li>
                <Link href="/contact" className="text-cream/80 underline-offset-4 hover:underline">
                  Send a prayer request
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-cream/15 pt-6 text-sm text-cream/55">
          {pastor.styled}, Pastor · {church.name}, {church.city}, {church.state}
        </p>
      </div>
    </footer>
  );
}
