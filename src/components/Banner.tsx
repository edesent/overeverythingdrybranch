import { church } from "@/lib/site";

/**
 * Their banner, redrawn.
 *
 * Christ Over Everything meets in a cream-walled room with a brass
 * chandelier and about thirty-five chairs. There is exactly one thing on the
 * wall behind the pulpit: a hand-lettered rose banner, dark maroon capitals,
 * a little column of stars at each end, and a white strip along the bottom
 * with the ministry's name on it:
 *
 *     WE HAVE COME THIS FAR BY FAITH
 *          CHRIST OVER EVERYTHING MINISTRY
 *
 * It is in every video they have ever posted. This component is that banner,
 * same words, same colours, same stars — see public/photos/pastor-dee-pulpit.jpg.
 *
 * `size="hero"` is the home page. `size="mark"` is the small version used in
 * the header and the footer.
 */

function Stars({ className = "" }: { className?: string }) {
  return (
    <span className={`flex flex-col items-center justify-center gap-[0.35em] ${className}`} aria-hidden="true">
      <Star />
      <Star />
      <Star />
    </span>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="w-[1em] h-[1em] fill-cream/90">
      <path d="M12 1.6l2.9 6.6 7.1.7-5.3 4.8 1.5 7-6.2-3.6L5.8 20.7l1.5-7L2 8.9l7.1-.7z" />
    </svg>
  );
}

export default function Banner({ size = "hero" }: { size?: "hero" | "mark" }) {
  if (size === "mark") {
    return (
      <span className="banner inline-flex items-center gap-2 rounded-[3px] px-3 py-1.5">
        <span className="display text-cream text-[13px] sm:text-[15px] leading-none">CHRIST OVER EVERYTHING</span>
      </span>
    );
  }

  return (
    <div className="banner relative mx-auto w-full max-w-[56rem] rounded-[4px] px-5 py-7 sm:px-10 sm:py-10">
      <div className="flex items-center justify-between gap-3 sm:gap-6">
        <Stars className="text-[14px] sm:text-[22px] shrink-0" />

        <p className="display text-center text-maroon text-[clamp(1.9rem,8.2vw,5.1rem)] xl:text-[3.1rem] drop-shadow-[0_1px_0_rgba(255,250,241,0.25)]">
          We Have Come
          <br />
          This Far By Faith
        </p>

        <Stars className="text-[14px] sm:text-[22px] shrink-0" />
      </div>

      {/* The white strip stitched along the bottom of the real banner. */}
      <div className="mt-5 sm:mt-7 bg-cream/95 px-3 py-1.5 sm:py-2 text-center shadow-[0_2px_8px_-4px_rgba(59,31,26,0.6)]">
        <span className="display text-ink text-[clamp(0.72rem,2.5vw,1.3rem)]">{church.name.toUpperCase()}</span>
      </div>
    </div>
  );
}
