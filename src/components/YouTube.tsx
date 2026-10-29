"use client";

import { useState } from "react";

/**
 * A sermon that plays right on the page.
 *
 * Until someone taps play it is only the video's thumbnail, so the page does
 * not load YouTube's player for every sermon on the list. The thumbnail is
 * hqdefault (always exists, 4:3 with letterbox bars); cropping it to 16:9
 * drops the bars.
 */
export default function YouTube({
  id,
  title,
  priority = false,
  autoplay = false,
}: {
  id: string;
  title: string;
  priority?: boolean;
  /** Start in the playing state (when someone picked it from a list). */
  autoplay?: boolean;
}) {
  const [playing, setPlaying] = useState(autoplay);

  if (playing) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-ink">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play: ${title}`}
      className="group relative block aspect-video w-full overflow-hidden rounded-sm bg-ink"
    >
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        width={480}
        height={360}
        loading={priority ? "eager" : "lazy"}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(40,8,12,0.55)_100%)]" />
      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-rose-deep shadow-[0_10px_30px_-6px_rgba(20,4,8,0.8)] ring-4 ring-gold transition-colors group-hover:bg-flame sm:h-20 sm:w-20">
        <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-cream sm:h-8 sm:w-8" aria-hidden="true">
          <path d="M7 4.5v15l12.5-7.5z" />
        </svg>
      </span>
    </button>
  );
}
