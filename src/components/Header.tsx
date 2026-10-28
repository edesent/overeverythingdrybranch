"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import Banner from "./Banner";
import { nav } from "@/lib/site";

/**
 * The phone menu is rendered as a SIBLING of the header, never inside it:
 * a backdrop-blur ancestor traps position:fixed children and the menu comes
 * out invisible and untappable.
 */
export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            aria-label="Christ Over Everything Ministry, home"
            className="flex items-center gap-3"
          >
            <Image
              src="/photos/christ-over-everything-logo.webp"
              alt=""
              width={52}
              height={52}
              className="h-10 w-10 rounded-full object-cover shadow-sm sm:h-11 sm:w-11"
            />
            <Banner size="mark" />
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="display text-[17px] text-ink/80 transition-colors hover:text-rose-deep"
              >
                {n.short}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="phone-menu"
            className="lg:hidden display rounded-sm border border-ink/20 px-3 py-1.5 text-[15px] text-ink"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {open && (
        <div id="phone-menu" className="lg:hidden sticky top-[57px] z-30 border-b border-ink/10 bg-paper shadow-lg">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-2 sm:px-6">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="display border-b border-ink/10 py-3 text-[22px] text-ink last:border-0"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
