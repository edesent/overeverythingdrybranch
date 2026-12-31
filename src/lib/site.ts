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
 *  - Confirmed by the church: service times (31 Oct 2026), and the revival
 *    date and time (Pastor Dee's text, 6 Nov 2026).
 */

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.christovereverythingministry.com";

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
  instagram: "https://www.instagram.com/coem_pastordee/",
  instagramHandle: "@coem_pastordee",
  youtube: "https://www.youtube.com/@prophetessdee.ministry",
  /** Pastor Dee's text, 9 Nov 2026: a podcast channel to follow alongside FB and YouTube. */
  podcast: "https://podpoint.com/christ-over-everything-church/making-it-on-broken-pieces",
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
 * Pastor Dee's flyer for the 28 Oct 2026 State of the Church address. The
 * event has passed, so it belongs in Recent Happenings rather than the hero.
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

/** A vertical clip Pastor Dee asked us to add on 6 Nov 2026. */
export const latestShort = {
  id: "BwlrLYbh8MU",
  title: "Pastor Dee singing",
  note: "A recent moment from Pastor Dee",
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
    src: "/photos/pastor-dee.jpg",
    alt: "Pastor Daisy Howard smiling in a blue dress, standing with her hands at her sides.",
    width: 780,
    height: 974,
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
  /** Held by phone: the number to dial, shown as a tap-to-call link. */
  dialIn?: string;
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
  {
    // From her Weekly Prayer Call flyer (Facebook, Nov 2026); the guest changes weekly, the call doesn't.
    id: "prayer-call",
    name: "Prayer Call",
    dow: 6,
    time24: "21:00",
    rule: "Every Saturday",
    note: "By phone, from anywhere, hosted by Pastor Dee. Come expecting, come believing, come ready for God to move.",
    dialIn: "774-773-4588",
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
    // Pastor Dee, text of 30 Nov 2026: corrected from December 4th to
    // "December 2 at seven p.m." — our annual end of year revival with
    // random holiday gift card giveaways.
    start: "2026-12-02",
    endsOn: "2026-12-02",
    time24: "19:00",
    summary: "Our annual End of Year Revival, with random holiday gift card giveaways.",
    href: "/revival",
  },
];

/**
 * Online giving. Confirmed by the church, 1 Nov 2026: Cash App is live now
 * ($ProphetessDee). Pastor Dee's text, 30 Nov 2026: the official online
 * giving platform has arrived — a Zeffy donation form for "The Restoration
 * Project" — and goes on this page too.
 */
export const giving = {
  provider: "Cash App",
  url: "https://cash.app/$ProphetessDee",
  label: "Give via Cash App",
};

export const restorationProject = {
  label: "The Restoration Project",
  url: "https://www.zeffy.com/en-US/donation-form/the-restoration-project",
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
  /** Listed under "More to watch" on /sermons instead of "In this house" / "Preaching away". */
  more?: boolean;
  /** Opens the large player at the top of the home page's sermon section. */
  feature?: boolean;
  /** Set for a video on their Facebook page instead of YouTube; `id` is then just a key. */
  facebook?: string;
  /**
   * A correction notice shown under this sermon only. Pastor Dee's text,
   * 10 Nov 2026: she misspoke in the sermon about an Obama-era policy and
   * wants the record set straight for anyone watching.
   */
  disclaimer?: string;
};

export const sermons: Sermon[] = [
  { id: "dG1zTuUAgwc", title: "How to use Praise As a Weapon", note: "A throwback sermon", here: true },
  { id: "mPuxO0lximE", title: "Count it All Joy", note: "At New Pleasant Grove, September 2026" },
  { id: "J9ulHIg1iHM", title: "Let’s Get to the other Side", note: "At Mt. Olive Baptist Church, August 2026" },
  { id: "cZKeG1vMnT0", title: "Get the Dirt out of your Well", note: "Revival at Greater Bethel Baptist" },
  { id: "iTYZgzjDUCI", title: "Don’t Let Them Find You Where They Left You", note: "" },
  { id: "ZQc1IB-fdbk", title: "God Blocked It for your Good", note: "Why a thing didn’t work out" },
  { id: "56iY_orhQYU", title: "Get Up, It’s Time to Leave Midian", note: "At St. Matthew Baptist Church" },
  { id: "kuJMwlXFRgI", title: "You Have to Go Through With It", note: "At Saint Luke Baptist Church" },
  { id: "WE3OAv-u8Ww", title: "Deliverance is your portion in this season", note: "" },
  { id: "NqR7gI4Vnmw", title: "Through It All, You Will Survive", note: "" },
  { id: "QSikVWWjDc4", title: "Face your Giant", note: "From a 2017 sermon" },
  // This is an address, not a sermon, so it stays out of the home-page preaching showcase.
  { id: "u-Cqs_5bPqI", title: "Another Generation", note: "2026 State of the Church address", here: true },
  { id: "du_hABmibmU", title: "Learning to be Thankful", note: "At Shiloh Baptist Church" },
  { id: "Xnx6q4XxiKE", title: "Mother’s Day at New Pleasant Grove", note: "May 2026" },
  { id: "Nt8HH0wkjuk", title: "Pastor Dee singing before the sermon", note: "At Christ Over Everything", here: true },
  { id: "uU2uDsg27PE", title: "Pastor Paul Kelley in Revival", note: "At Christ Over Everything", here: true },
  { id: "krK5lEdLMo0", title: "Pastor Barry Mitchell in Revival", note: "At Christ Over Everything", here: true },
  // Sent by Pastor Dee, 6 Nov 2026 ("put him with Pastor Mitchell under revivals").
  {
    id: "fb-1492342042691323",
    title: "Pastor Christopher Cabiness in Revival",
    note: "At Christ Over Everything",
    here: true,
    facebook: "https://www.facebook.com/reel/1492342042691323/",
  },
  // Pastor Dee's text, 9 Nov 2026: "a couple more videos ... to the other 19 already referenced".
  { id: "4VfInjZ4xOc", title: "Do the Math", note: "From October 2025", here: true },
  {
    id: "_0GeGIEo4qs",
    title: "Pastor Abraham Crockett in Revival",
    note: "At Christ Over Everything (old Sanctuary)",
    here: true,
  },
  // Pastor Dee's text, 9 Nov 2026: "did you pull over the video ... Teaching Bible study at NPG".
  { id: "3hmt0I5B1_U", title: "Teaching Bible Study", note: "At New Pleasant Grove, October 2025" },
  // Pastor Dee's text, 10 Nov 2026: found this one on YouTube and asked for it to be added.
  {
    id: "XGPC5XysWvA",
    title: "When the Church goes back to being the Church",
    note: "",
    here: true,
    // Pastor Dee's text, 10 Nov 2026: a correction to something she said in the sermon.
    disclaimer:
      "A note on this sermon: President Obama publicly supported same-sex marriage, his administration backed the plaintiffs in the Supreme Court litigation, his Justice Department took part in litigation supporting marriage equality, and he celebrated the Court's decision — but he did not sign a law making same-sex marriage legal.",
  },
  // Pastor Dee's text, 10 Nov 2026: "This one needs to be on the website. It's Pastor Shedrick Ellington in revival".
  { id: "ampnE3P6SJc", title: "Pastor Shedrick Ellington in Revival", note: "At Christ Over Everything", here: true },
  // Added 18 Dec 2026: four more public YouTube videos, listed under "More to watch" on /sermons.
  // The home page opens its sermon player on the one marked `feature`.
  {
    id: "elder-sparks-opening-prayer",
    facebook: "https://www.facebook.com/reel/3361750404012657/",
    title: "Thank You for Another Day | A Soul-Stirring Prayer by the Late Elder Peter Sparks",
    note: "Another Jewel from Our Treasure Archives",
    disclaimer: "Pray with the late Elder Peter Sparks, co-founder of Christ Over Everything Ministry. Subscribe on YouTube for more from the ministry’s archives.",
    more: true,
  },
  {
    id: "KITnc_17AqE",
    title: "Kadarius Singing — From the Treasured Archives | I Won’t Complain",
    note: "",
    more: true,
  },
  {
    id: "L8-84Z6uuak",
    title: "Jesus's Probable Causes of Death — Featuring Pastor Dee",
    note: "From the treasured archives",
    disclaimer: "Pastor Dee reflects on what Jesus endured at the Crucifixion. Subscribe to Christ Over Everything Ministry on YouTube for more sermons.",
    more: true,
  },
  { id: "xJJh_d-N0TA", title: "I Am My Mother’s Child", note: "Featured video", more: true, feature: true },
  {
    id: "6_mzKWj9p6c",
    title: "The Bible Uncovered, Episode One (Enhanced Edition)",
    note: "Episode One · Enhanced edition",
    more: true,
  },
  { id: "glukUcl6m-k", title: "Where Is Leroy? Part Two", note: "Part Two", more: true },
  {
    id: "si33cIMXAYI",
    title: "The Bible Uncovered, Episode One (Original Edition)",
    note: "Episode One · Original edition",
    more: true,
  },
  { id: "QcayVjsVTiY", title: "The King Who Feared a Baby", note: "", more: true },
];

/**
 * Their statement of faith, word for word from Pastor Dee's supplied printout. Six points.
 * Shown on /about.
 */
export const statementOfFaith = [
  "We believe the Holy Bible to be the authoritative, infallible and irrefutable spoken Word of God written by holy men inspired by God.",
  "We believe the Holy Bible to be the roadmap of life which will guide us and direct us through life.",
  "We believe that all born again believers should seek to be filled inwardly with power from on high thereby being equipped to fight the good fight of faith.",
  "We believe in confession and repentance of one’s sins to the Heavenly Father.",
  "We believe that water baptism is necessary and that the mindset afterwards to walk in the newness of life is attainable.",
  "We believe that Jesus Christ is the Son of God and was born a natural life, lived and then died by crucifixion, arose again the 3rd day with all power in His hands and is alive for evermore.",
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

/**
 * TikTok-to-YouTube trailer destinations.
 * Keep the public YouTube IDs and campaign labels together so TikTok and the ministry
 * trailer landing page use the same verified destinations.
 */
export const tiktokYouTubeTrailers = [
  {
    id: "6shaGCGaQpo",
    title: "What Couldn’t Herod Control? | The Bible Uncovered — Episode 2",
    note: "Watch the full trailer, then continue to Episode 2 on YouTube.",
    campaign: "tbu-ep2-r01",
  },
  {
    id: "Blgf-zO2AhY",
    title: "Would You Trust Herod? | The Bible Uncovered — Episode 2",
    note: "Watch the full trailer, then continue to Episode 2 on YouTube.",
    campaign: "tbu-ep2-r02",
  },
] as const;
