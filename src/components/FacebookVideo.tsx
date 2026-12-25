/**
 * A video that lives on the ministry's Facebook page rather than YouTube.
 * Facebook's own player, inline. Keep the archive prayer in its native portrait format.
 */
export default function FacebookVideo({ href, title }: { href: string; title: string }) {
  const src = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(href)}&show_text=false&width=560`;
  const prayer = href === "https://www.facebook.com/reel/3361750404012657/";
  if (prayer) {
    return (
      <div>
        <div className="relative mx-auto aspect-[9/16] w-full max-w-xs overflow-hidden rounded-sm bg-ink">
          <iframe
            src={src + "&autoplay=false"}
            title={title}
            loading="lazy"
            allow="encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
        <a href={href} target="_blank" rel="noopener noreferrer"
          className="mt-3 inline-block font-semibold text-rose-deep underline underline-offset-4">
          Watch Elder Sparks’ prayer on Facebook
        </a>
      </div>
    );
  }
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-ink">
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    </div>
  );
}
