import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { church, isDemo, pastor, siteUrl } from "@/lib/site";
import "./globals.css";

// Dated things (the next service, events that expire) switch over on their own; re-render hourly.
export const revalidate = 3600;

// Staatliches: condensed painted capitals, the closest thing to the lettering
// on their own banner. Source Sans 3 for everything that has to be read.
const display = localFont({
  src: "../fonts/staatliches-400.woff2",
  variable: "--font-display",
  display: "swap",
});
const body = localFont({
  src: "../fonts/source-sans-3-400-700.woff2",
  variable: "--font-body",
  display: "swap",
});

const description = `${church.name} is a small church in ${church.city}, ${church.state}, founded by ${pastor.styled} in ${church.founded}. Sermons, giving, and the End of Year Revival.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${church.name} · ${church.city}, ${church.stateCode}`,
    template: `%s · ${church.short}`,
  },
  description,
  openGraph: {
    type: "website",
    siteName: church.name,
    title: church.name,
    description,
    // The link preview when the site is texted or shared: their banner, pink-red with the ministry name.
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${church.name}, ${church.city}, ${church.state}` }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  robots: isDemo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#f8f2e7",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: church.name,
  url: siteUrl,
  description,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${church.streetNumber} ${church.street}`.trim(),
    addressLocality: church.city,
    addressRegion: church.stateCode,
    postalCode: church.zip,
    addressCountry: "US",
  },
  founder: { "@type": "Person", name: pastor.styled },
  foundingDate: "2019-09",
  sameAs: [church.facebook, church.instagram, church.youtube].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Metricool website analytics — official ministry domain only. */}
        <script dangerouslySetInnerHTML={{ __html: "if ([\"www.christovereverythingministry.com\",\"christovereverythingministry.com\"].includes(location.hostname)) {function loadScript(a){var b=document.getElementsByTagName(\"head\")[0],c=document.createElement(\"script\");c.type=\"text/javascript\",c.src=\"https://tracker.metricool.com/resources/be.js\",c.onload=a,b.appendChild(c)}loadScript(function(){beTracker.t({hash:\"665f688928c3a10404ccbe8012f88ea9\"})});}" }} />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Reveal />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
