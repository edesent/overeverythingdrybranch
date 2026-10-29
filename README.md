# Christ Over Everything Ministry — Dry Branch, Georgia

Website concept for Christ Over Everything Ministry, Dry Branch, Georgia.
Pastor Daisy Howard — "Pastor Dee" — who founded the ministry in September 2019.
Requested through the Small Church Grant (October 2026). She asked for
**"Online giving, sermons, events"**, with the **end of year revival on the first
Friday in December 2026** coming up, and said they have **"nothing online yet"**
for giving. The grant form also said a website would be used for their **food pantry**.

Preview: https://overeverythingdrybranch.elijahdesent.com (hidden from search engines; see "Going live").

## Read this before editing (for people and AI assistants)

- **Next.js 16.2 (App Router) + React 19 + Tailwind CSS v4.** This is NOT Next 13/14:
  - Page `params` and `searchParams` are **Promises**. Write `({ params }: { params: Promise<{ slug: string }> })` and `await` it.
  - Never name a component prop `ref`; it is reserved in React 19.
  - Tailwind v4 has no `tailwind.config.js`. Colours and fonts live in `src/app/globals.css` under `:root` and `@theme inline`. Custom classes go inside `@layer components`.
- **Type curly quotes and apostrophes as the characters themselves (’ “ ”), not as `&rsquo;` / `&ldquo;`.**
- **Deploys:** every push to `main` auto-deploys on Vercel. Run `npm run build` first. If the type-check fails, the live site does not update.
- **Commit email** must be `Elimark1611@gmail.com`, or Vercel blocks the deploy.
- **Fonts are self-hosted** in `src/fonts/` (`bash scripts/get-font.sh "<Family>" <weight>`). Don’t switch to `next/font/google`.
- **Times are set in the sans** (`.time` class), never in a display serif.

## Where things live

| To change… | Edit |
| --- | --- |
| Service times | `services` in `src/lib/site.ts` |
| **The "these times aren’t confirmed" notices** | `scheduleConfirmed` in `src/lib/site.ts` — flip it to `true` once Pastor Dee confirms, and every warning disappears |
| A special event (drops off by itself after `endsOn`) | `events` in `src/lib/site.ts` |
| Sermons | `sermons` in `src/lib/site.ts` — just the YouTube video id and her own title |
| Online giving | `giving.url` in `src/lib/site.ts` — fill it and a Give button appears on `/give` |
| Statement of faith | `statementOfFaith` in `src/lib/site.ts` |
| Address, phone, Facebook, YouTube | `church` in `src/lib/site.ts` |
| Pastor | `pastor` in `src/lib/site.ts` |
| Navigation | `nav` in `src/lib/site.ts` |
| The church photo behind the banner on the home page | `heroPhoto` in `src/lib/site.ts` (`public/photos/church-exterior-hd.jpg`, their Facebook photo sharpened; full-bleed behind the banner, porch kept ~54% across so it shows between banner and poster) |
| Photos | `public/photos/`. Alt text sits beside each image where it is used |

## How it works

**The concept is their banner.** Christ Over Everything meets in one cream-walled
room with a brass chandelier and about thirty-five chairs, and there is exactly
one thing on the wall behind the pulpit: a hand-lettered rose banner with dark
maroon capitals and a little column of stars at each end —

> **WE HAVE COME THIS FAR BY FAITH**
> CHRIST OVER EVERYTHING MINISTRY

It is in every video the ministry has ever posted (see
`public/photos/pastor-dee-pulpit.jpg`). It is the old hymn, and for a church
started in September 2019 it is also a plain statement of fact.

- **The banner is the home page.** `src/components/Banner.tsx` redraws it —
  same words, same rose, same maroon lettering, same stars, same white strip
  along the bottom with the ministry name. `size="hero"` is the home page;
  `size="mark"` is the small version in the header and footer.
- **The colours are off that wall.** `src/app/globals.css`: `--rose` is the
  banner cloth, `--rose-deep` its lettering, `--paper` the plaster, `--oak`
  the riser and communion table.
- **Everything she asked for sits directly under the banner**, in the order she
  gave it: the revival, the sermons, then giving — plus the food pantry.
- **The sermon titles are hers.** `/sermons` and the home page list is her own
  wording off the YouTube channel ("Get the Dirt out of your Well", "Don’t Let
  Them Find You Where They Left You"). Don’t reword them — it is the best
  writing on the site.
- **`.unbox`** crops the black bars off the two photos. Both are frames from
  the church's own phone videos, letterboxed to 16:9 by YouTube; `object-fit`
  crops to 4:3 without touching the file and without ever upscaling it.
- **Events expire by themselves.** Each event has `endsOn`; the pages re-render
  hourly (`revalidate = 3600` in `layout.tsx`). Keep that line. After 4 December
  2026 the revival band vanishes from the home page and `/revival` says the next
  one isn’t set yet.
- **Forms** post to `/api/form`, which sends to the Slack/Teams webhook in
  `FORM_WEBHOOK_URL`. Until that env var is set, the form tells people to call
  the church. Spam defences: signed load-time token, honeypot, rate limit, no
  links in free text.

## Confirm with the church

Most of this site was rebuilt from sources the church no longer controls. These
are the things to check before it goes live.

1. **The street address and phone were corrected by the church on 28 October
   2026.** The site now uses 5600 Bullard Road, Dry Branch, GA 31020 and the
   church line ending in 7656. The old P.O. box and phone must not be restored.
2. **Service times are a placeholder and are labelled as such.** Sunday worship
   11:00 and Wednesday Bible study 7:00pm are *assumptions* — no schedule is
   published anywhere. `scheduleConfirmed` is `false`, so `/visit` and the home
   page both tell visitors the times aren’t confirmed and to call first. Get the
   real times, set them in `services`, then flip `scheduleConfirmed` to `true`.
3. **The revival dates.** The form said "End of your revival, first friday in
   December twenty twenty six" — read here as the **End of Year Revival on
   Friday 4 December 2026**, one night. Confirm the reading, how many nights it
   runs (their past revivals ran several), and who is preaching. `events` in
   `site.ts`.
4. **Online giving.** Confirmed as "nothing online yet" and nothing was found.
   `/give` shows in-person and by-mail giving and offers to set an account up.
   (The `$moneytransferc` Cash App tag on their old site belonged to the Daily
   Gospel Network sponsor, not to the church — deliberately not used.)
5. **The food pantry.** The grant form says that is how they would use a
   website, but the day and hours are unknown. The home page says so rather
   than inventing them. Once known, add it to `services` or `events`.
6. **Is Pastor Dee the pastor?** The grant form listed Daisy Howard as "church
   secretary or administrator", but their old site, MapQuest and their own
   Facebook posts all say she founded and pastors the ministry. The site treats
   her as pastor. Worth one sentence of confirmation.
7. **The logo.** There isn’t one on the site, because no image of it survives —
   their old site's `Logo.jpg` was never archived and every copy 404s, and the
   Facebook page is behind a login. The banner does the job of a logo for now.
   If she has the original artwork, it should go in.
8. **Denomination** is nowhere online, so the site never names one.
9. **Photos.** Only two, both frames from their own YouTube videos. Real photos
   of the building, the congregation and the pantry would lift the whole site —
   particularly an exterior shot, which the site has nothing of.

## Rules that keep the site honest

- Real church photos only. No stock photos and no AI images.
- No “Watch live” button unless they really stream. (They post recordings, not
  live streams — the site links to the channel, it does not claim a live feed.)
- The phone number is stored base64 (`phoneB64`) and assembled in the browser by `src/components/Phone.tsx`. Never type the digits into a page.
- No raw email addresses on the site. Link to `/contact`.

## Going live

Set `NEXT_PUBLIC_SITE_URL` to the real domain in Vercel. That turns off the noindex robots rule and fixes canonicals and JSON-LD in one move. **Delete the two demo-tracking lines in `src/app/layout.tsx`** (the comment and the `demo.js` script) when the church pays or goes live.

Note: their old domain `christovereverythingministry.com` has lapsed — it no
longer resolves. If she wants it back, check whether it can be re-registered
before buying a different one.
