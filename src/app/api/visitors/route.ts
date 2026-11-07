import { TZ } from "@/lib/site";
import { nowInChurch } from "@/lib/schedule";

/**
 * The footer's visitor counter. The numbers are Vercel Web Analytics: the
 * team's analytics drain stores every pageview in the CRM, and the CRM's
 * /api/site-stats reads them back with a read-only key for this site
 * (SITE_ANALYTICS_KEY). Until that key is set this answers 503 and the footer
 * shows nothing.
 *
 * "Visitors" are Vercel's: distinct visitors per day, added up since launch.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATS = "https://www.elijahdesent.com/api/site-stats";
/** The day the site went live on its own domain. */
export const SINCE = "2026-11-06";
/** The longest range site-stats answers in one go. */
const CHUNK_DAYS = 400;

const addDays = (iso: string, n: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);

export async function GET() {
  const key = process.env.SITE_ANALYTICS_KEY;
  if (!key) return Response.json({ error: "The visitor counter isn’t switched on yet." }, { status: 503 });

  const today = nowInChurch().date;
  let visitors = 0;
  try {
    for (let from = SINCE; from <= today; ) {
      const to = addDays(from, CHUNK_DAYS - 1) < today ? addDays(from, CHUNK_DAYS - 1) : today;
      const q = new URLSearchParams({ key, from, to, tz: TZ });
      const res = await fetch(`${STATS}?${q}`, { cache: "no-store" });
      if (!res.ok) throw new Error(String(res.status));
      visitors += ((await res.json()) as { visitors?: number }).visitors ?? 0;
      from = addDays(to, 1);
    }
  } catch {
    return Response.json({ error: "Couldn’t load the visitor count." }, { status: 502 });
  }

  return Response.json(
    { visitors, since: SINCE },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" } },
  );
}
