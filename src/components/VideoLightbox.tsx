"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * A YouTube video playing over the page. Closes on the ✕, a click outside the
 * video, or Escape.
 *
 * Rendered into <body> through a portal: the scroll-reveal sections use
 * transforms, and a transformed ancestor would trap a position:fixed overlay
 * inside the section.
 */
export default function VideoLightbox({
  id,
  title,
  aspect = "landscape",
  autoplay = false,
  playbackHelp = false,
  onClose,
}: {
  id: string;
  title: string;
  aspect?: "landscape" | "portrait";
  /** Defaults to false: the video opens paused until the viewer taps YouTube's Play button. */
  autoplay?: boolean;
  playbackHelp?: boolean;
  onClose: () => void;
}) {
  const [useTikTok, setUseTikTok] = useState(false);
  const [standardPlayer, setStandardPlayer] = useState(false);
  const playerHost = playbackHelp && standardPlayer ? "www.youtube.com" : "www.youtube-nocookie.com";
  const isPrayer = id === "Ye2y3xw5wGU";
  const showTikTok = isPrayer && useTikTok;
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    close.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      style={playbackHelp ? { overflowY: "auto" } : undefined}
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(30,6,10,0.88)] p-4 backdrop-blur-sm sm:p-8"
    >
      <div className={aspect === "portrait" ? "w-full max-w-sm" : playbackHelp ? "my-auto w-full max-w-5xl" : "w-full max-w-5xl"} onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="display min-w-0 truncate text-[clamp(1.1rem,3vw,1.6rem)] text-cream">{title}</p>
          <button
            ref={close}
            type="button"
            onClick={onClose}
            className="display shrink-0 rounded-sm bg-gold px-4 py-1.5 text-[17px] text-maroon transition-colors hover:bg-cream"
          >
            Close ✕
          </button>
        </div>
        {isPrayer && (
          <div className="mb-4 flex flex-wrap items-center justify-center gap-2 text-center text-base text-cream">
            <span aria-live="polite">
              {showTikTok ? "Tap Play, then unmute if needed." : "Stuck at 0:00?"}
            </span>
            <button
              type="button"
              onClick={() => setUseTikTok((current) => !current)}
              className="rounded-sm bg-cream px-4 py-2 font-semibold text-maroon hover:bg-gold"
            >
              {showTikTok ? "Use YouTube" : "Play via TikTok"}
            </button>
          </div>
        )}
        <div
          style={isPrayer ? { maxHeight: "max(140px, calc(100dvh - 14rem))" } : undefined}
          className={`relative w-full overflow-hidden rounded-sm bg-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] ring-4 ring-gold ${
            showTikTok ? "mx-auto max-w-sm aspect-[9/16]" : aspect === "portrait" ? "aspect-[9/16]" : "aspect-video"
          }`}
        >
          <iframe
            key={showTikTok ? "tiktok" : playerHost}
            src={showTikTok
              ? "https://www.tiktok.com/player/v1/7722687638955658510?autoplay=0&loop=0&rel=0&controls=1&force_muted=0"
              : `https://${playerHost}/embed/${id}?autoplay=${autoplay ? 1 : 0}&rel=0&playsinline=1${playbackHelp ? "&controls=1" : ""}`}
            title={showTikTok ? `${title} — TikTok` : title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>
        {playbackHelp && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-base text-cream">
            <p aria-live="polite">
              {standardPlayer ? "Standard YouTube player selected. Press Play." : "Press Play in the video. Stuck at 0:00?"}
            </p>
            <button
              type="button"
              onClick={() => setStandardPlayer((current) => !current)}
              className="min-h-11 rounded-sm bg-cream px-4 py-2 font-semibold text-maroon hover:bg-gold"
            >
              {standardPlayer ? "Use privacy-enhanced player" : "Try standard YouTube player"}
            </button>
          </div>
        )}
        <a
          href={`https://www.youtube.com/watch?v=${id}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="mt-3 inline-block text-[15px] text-cream/80 underline underline-offset-4 hover:text-cream"
        >
          Not playing? Watch it on YouTube
        </a>
      </div>
    </div>,
    document.body,
  );
}

/** Anything clickable (a thumbnail, a poster) that opens a video in the lightbox. */
export function VideoButton({
  id,
  title,
  aspect = "landscape",
  autoplay = false,
  playbackHelp = false,
  className,
  children,
}: {
  id: string;
  title: string;
  aspect?: "landscape" | "portrait";
  autoplay?: boolean;
  playbackHelp?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={`Play: ${title}`} className={className}>
        {children}
      </button>
      {open && (
        <VideoLightbox id={id} title={title} aspect={aspect} autoplay={autoplay} playbackHelp={playbackHelp} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
