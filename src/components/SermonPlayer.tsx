"use client";

import { useState } from "react";
import YouTube from "./YouTube";
import type { Sermon } from "@/lib/site";

/**
 * One big player and the list beside it. Tapping a title plays it in the
 * player instead of sending people off to YouTube.
 */
export default function SermonPlayer({ items }: { items: Sermon[] }) {
  const [current, setCurrent] = useState(items[0]);
  const [picked, setPicked] = useState(false);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
      <div>
        <YouTube key={current.id} id={current.id} title={current.title} autoplay={picked} />
        <h3 className="bill-line mt-5 text-[clamp(1.7rem,4.4vw,2.6rem)] text-ink">{current.title}</h3>
        {current.note && <p className="mt-1 text-sm uppercase tracking-[0.14em] text-rose-deep">{current.note}</p>}
      </div>

      <ul className="border-t-4 border-gold">
        {items.map((s) => {
          const on = s.id === current.id;
          return (
            <li key={s.id} className="border-b border-ink/15">
              <button
                type="button"
                onClick={() => {
                  setCurrent(s);
                  setPicked(true);
                }}
                aria-current={on ? "true" : undefined}
                className={`group flex w-full items-center gap-4 py-3 text-left transition-colors hover:bg-rose-soft/60 ${on ? "bg-rose-soft/70" : ""}`}
              >
                <img
                  src={`https://i.ytimg.com/vi/${s.id}/mqdefault.jpg`}
                  alt=""
                  width={320}
                  height={180}
                  loading="lazy"
                  className="aspect-video w-24 shrink-0 rounded-sm object-cover sm:w-28"
                />
                <span className="min-w-0">
                  <span
                    className={`bill-line block text-[clamp(1.15rem,3.4vw,1.45rem)] transition-colors group-hover:text-rose-deep ${on ? "text-rose-deep" : "text-ink"}`}
                  >
                    {s.title}
                  </span>
                  <span className="mt-0.5 block text-xs uppercase tracking-[0.14em] text-ink/55">
                    {on ? "Now showing" : s.note || "Watch"}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
