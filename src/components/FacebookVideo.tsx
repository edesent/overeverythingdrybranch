/**
 * A video that lives on the ministry's Facebook page rather than YouTube.
 * Facebook's own player, inline, 16:9.
 */
export default function FacebookVideo({ href, title }: { href: string; title: string }) {
  const src = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(href)}&show_text=false&width=560`;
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
