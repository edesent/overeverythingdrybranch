import { VideoButton } from "./VideoLightbox";

/**
 * A sermon thumbnail. Tapping it plays the video in the lightbox, over the
 * page, so nobody leaves the site to watch.
 *
 * The thumbnail is hqdefault (always exists, 4:3 with letterbox bars);
 * cropping it to 16:9 drops the bars.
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
  autoplay?: boolean;
}) {
  // Documentary headlines need the center of the image unobstructed.
  const documentary = title.startsWith("The Bible Uncovered");
  const playPosition = documentary
    ? "bottom-3 right-3 h-11 w-11"
    : "left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 sm:h-20 sm:w-20";

  return (
    <VideoButton
      id={id}
      title={title}
      autoplay={autoplay}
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
      <span className={`absolute ${playPosition} flex items-center justify-center rounded-full bg-rose-deep shadow-[0_10px_30px_-6px_rgba(20,4,8,0.8)] ring-4 ring-gold transition-colors group-hover:bg-flame`}>
        <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-cream sm:h-8 sm:w-8" aria-hidden="true">
          <path d="M7 4.5v15l12.5-7.5z" />
        </svg>
      </span>
    </VideoButton>
  );
}
