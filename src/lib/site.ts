/**
 * Everything a pastor or volunteer is likely to change lives in this file:
 * service times, special events, giving, address and links.
 *
 * Sources:
 *  - Small Church Grant request form, 18 Oct 2026 (what they asked for, phone,
 *    PO Box, attendance, "End of year revival, first Friday in December 2026").
 *  - Their old site christovereverythingministry.com, recovered from the
 *    Wayback Machine capture of 27 Sep 2024 (the domain has since lapsed):
 *    founding date, tagline, Pastor Dee's bio, the statement of faith, the
 *    gmail address and the Facebook link.
 *  - Their YouTube channel, youtube.com/@prophetessdee.ministry (27 videos):
 *    every sermon title and video id below, and both photos.
 *
 * NOT confirmed yet — see "Confirm with the church" in README.md:
 * the service times and the revival dates.
 */

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://overeverythingdrybranch.elijahdesent.com";

/**
 * Preview hosts stay out of search. Once NEXT_PUBLIC_SITE_URL is set to the
 * church's real domain this turns off by itself.
 */
export const isDemo = /(\.dfd\.llc|\.vercel\.app|\.elijahdesent\.com)$/.test(new URL(siteUrl).hostname);

/** The church's own time zone. Every "today" and "next service" is worked out here. */
export const TZ = "America/New_York";

export const church = {
  name: "Christ Over Everything Ministry",
  short: "Christ Over Everything",
  street: "Bullard Road",
  streetNumber: "5600",
  city: "Dry Branch",
  stateCode: "GA",
  state: "Georgia",
  zip: "31020",
  /** Their own banner, hand-lettered, hanging behind the pulpit. */
  welcome: "We have come this far by faith",
  /** Their old site's own line for what the ministry is for. */
  tagline: "Encouragement, Inspiration, and Motivation",
  founded: "September 2019",
  phoneB64: "NDc4MjA3NzY1Ng==",
  mapsUrl: "https://www.google.com/maps?q=5600+Bullard+Road,+Dry+Branch,+GA+31020",
  facebook: "https://www.facebook.com/prophetessdee.ministry",
  youtube: "https://www.youtube.com/@prophetessdee.ministry",
};

/**
 * The church building, full-bleed behind the banner and the poster at the
 * top of the home page. Their own photo off Facebook, sharpened (nothing
 * added or changed), cropped wide so the porch sits ~54% across: that is
 * where the empty middle column of the hero grid leaves it showing between
 * the banner and the poster. A replacement needs the porch in the same spot.
 */
export const heroPhoto = {
  src: "/photos/church-exterior-hd.jpg",
  alt: "Christ Over Everything Ministry from Bullard Road: a brick church with a white columned porch and red steps, set back on a lawn among tall trees.",
  width: 845,
  height: 528,
  /** CSS object-position: keeps the building in frame as the hero gets wider or taller. */
  position: "54% 55%",
};

/**
 * The poster beside the banner. Their own flyer for Pastor Dee's State of the
 * Church address, "The City & the Church: A Vision for Macon". Clicking it
 * plays the address itself from YouTube (Another Generation v2, the enlarged
 * copy she posted 5 Nov 2026). Swap in the next event's flyer the same way.
 */
export const heroPoster = {
  src: "/photos/city-and-church-poster.jpg",
  alt: "Christ Over Everything Ministry presents The City & the Church: A Vision for Macon. Pastor Dee addresses the State of the Church on Wednesday, in person and on livestream, with a call to action. There is no cost to attend.",
  width: 1024,
  height: 1525,
  /** Clicking the poster plays this video in the lightbox. */
  videoId: "u-Cqs_5bPqI",
  caption: "Watch the State of the Church address",
};

export const pastor = {
  name: "Daisy Howard",
  title: "Pastor",
  styled: "Pastor Daisy Howard",
  /** What everyone actually calls her. */
  called: "Pastor Dee",
  /** Her studio portrait, off the ministry's Facebook page (cropped from the full-length original). */
  photo: "/photos/pastor-dee.jpg",
  /** Full-length portrait for "A word from Pastor Dee" on the home page (supplied by Eli 2 Nov 2026). */
  fullLength: {
    src: "/photos/pastor-dee-full-length.jpg",
    alt: "Pastor Daisy Howard, smiling, in a yellow dress with large black polka dots, black puffed sleeves and a black ruffled hem.",
    width: 800,
    height: 1426,
  },
  /**
   * "A word from Pastor Dee" on the home page. DRAFT, written for the demo
   * from what the ministry has said about itself — Pastor Dee should approve
   * it or put it in her own words.
   */
  invitation: [
    "I started Christ Over Everything in September 2019 on one idea: a church is built on service — to God, and to the people right around us in Dry Branch and Macon.",
    "We are a small church, and that is a gift. When you walk in on Bullard Road you will be noticed, you will be prayed for, and you won’t be a stranger for long.",
    "If you can’t be with us in person, my sermons are on our YouTube channel. But I would love to see you in the room. Come as you are.",
  ],
};

/**
 * The regular week. `nth` limits a service to certain weeks of the month
 * (e.g. worship on the first and third Sundays only).
 *
 * Confirmed by the church, 1 Nov 2026: Sunday worship at 10am, Thursday
 * Bible Study at 7pm (Bible Study is suspended during the winter months).
 */
export const scheduleConfirmed = true;

export type Service = {
  id: string;
  name: string;
  /** 0 = Sunday … 6 = Saturday */
  dow: number;
  time24: string;
  nth?: number[];
  rule: string;
  note: string;
};

export const services: Service[] = [
  {
    id: "worship",
    name: "Sunday Worship",
    dow: 0,
    time24: "10:00",
    rule: "Every Sunday",
    note: "Praise, the Word, and prayer. Come as you are.",
  },
  {
    id: "bible-study",
    name: "Bible Study",
    dow: 4,
    time24: "19:00",
    rule: "Every Thursday",
    note: "Open study around the table. Suspended during the winter months.",
  },
];

/**
 * Special events. Give each one a start date and an `endsOn` date; it drops
 * off the site by itself the day after it ends (the layout re-renders hourly).
 * Dates are YYYY-MM-DD.
 */
export type SpecialEvent = {
  id: string;
  title: string;
  start: string;
  endsOn: string;
  /** Shown instead of a time. Leave out when `time24` is set. */
  when?: string;
  time24?: string;
  summary: string;
  href?: string;
};

export const events: SpecialEvent[] = [
  {
    id: "end-of-year-revival",
    title: "End of Year Revival",
    // The form said "first friday in December twenty twenty six" — that is
    // Friday 4 December 2026. How many nights it runs is not confirmed; this
    // assumes the one night and expires the next morning.
    start: "2026-12-04",
    endsOn: "2026-12-04",
    // No start time: nobody told us one, so the page asks rather than guesses.
    when: "Evening — call the church for the start time",
    summary: "Closing out the year the way this church began it — in revival.",
    href: "/revival",
  },
];

/**
 * Online giving. Confirmed by the church, 1 Nov 2026: Cash App is live now
 * ($ProphetessDee); an official Christ Over Everything online giving
 * platform is expected in late November 2026.
 */
export const giving = {
  provider: "Cash App",
  url: "https://cash.app/$ProphetessDee",
  label: "Give via Cash App",
};

/**
 * Sermons, straight off their YouTube channel. Titles are Pastor Dee's own —
 * do not reword them, they are the best writing on the site.
 * `here` marks the ones preached at Christ Over Everything; the others were
 * preached as a guest at other churches.
 */
export type Sermon = {
  id: string;
  title: string;
  note: string;
  here?: boolean;
};

export const sermons: Sermon[] = [
  // "Another Generation v2" on YouTube: the enlarged re-upload that replaced uE70R76hgFs (Pastor Dee, 5 Nov 2026).
  { id: "u-Cqs_5bPqI", title: "Another Generation", note: "2026 State of the Church address", here: true },
  { id: "mPuxO0lximE", title: "Count it All Joy", note: "At New Pleasant Grove, September 2026" },
  { id: "J9ulHIg1iHM", title: "Let’s Get to the other Side", note: "At Mt. Olive Baptist Church, August 2026" },
  { id: "dG1zTuUAgwc", title: "How to use Praise As a Weapon", note: "A throwback sermon", here: true },
  { id: "cZKeG1vMnT0", title: "Get the Dirt out of your Well", note: "Revival at Greater Bethel Baptist" },
  { id: "iTYZgzjDUCI", title: "Don’t Let Them Find You Where They Left You", note: "" },
  { id: "ZQc1IB-fdbk", title: "God Blocked It for your Good", note: "Why a thing didn’t work out" },
  { id: "56iY_orhQYU", title: "Get Up, It’s Time to Leave Midian", note: "At St. Matthew Baptist Church" },
  { id: "kuJMwlXFRgI", title: "You Have to Go Through With It", note: "At Saint Luke Baptist Church" },
  { id: "WE3OAv-u8Ww", title: "Deliverance is your portion in this season", note: "" },
  { id: "NqR7gI4Vnmw", title: "Through It All, You Will Survive", note: "" },
  { id: "QSikVWWjDc4", title: "Face your Giant", note: "From a 2017 sermon" },
  { id: "du_hABmibmU", title: "Learning to be Thankful", note: "At Shiloh Baptist Church" },
  { id: "Xnx6q4XxiKE", title: "Mother’s Day at New Pleasant Grove", note: "May 2026" },
  { id: "Nt8HH0wkjuk", title: "Pastor Dee singing before the sermon", note: "At Christ Over Everything", here: true },
  { id: "uU2uDsg27PE", title: "Pastor Paul Kelley in Revival", note: "At Christ Over Everything", here: true },
  { id: "krK5lEdLMo0", title: "Pastor Barry Mitchell in Revival", note: "At Christ Over Everything", here: true },
];

/**
 * Their statement of faith, word for word from their old site. Six points.
 * Shown on /about.
 */
export const statementOfFaith = [
  "We believe the Holy Bible to be the authoritative, infallible and irrefutable spoken Word of God written by Holy men inspired by God.",
  "We believe the Holy Bible to be the roadmap of life which will guide us and direct us through life.",
  "We believe that all born again Believers should seek to be filled inwardly with power from on high thereby being equipped to fight the good fight of faith.",
  "We believe in confession and repentance of one’s sins to the Heavenly Father.",
  "We believe that water baptism is necessary and that the mindset afterwards to walk in the newness of life is attainable.",
  "We believe Jesus Christ was born a natural life, lived and then died by crucifixion, arose again the 3rd day with all power in His hands and is alive for evermore.",
];

/** Keep labels short: long uppercase labels wrap and break the header on phones. */
export const nav: { href: string; label: string; short: string }[] = [
  { href: "/revival", label: "Revival", short: "Revival" },
  { href: "/sermons", label: "Sermons", short: "Sermons" },
  { href: "/visit", label: "Visit", short: "Visit" },
  { href: "/give", label: "Giving", short: "Give" },
  { href: "/about", label: "About", short: "About" },
  { href: "/contact", label: "Contact", short: "Contact" },
];
