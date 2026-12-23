import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { brand } from "@/lib/content";

const GA_ID = "G-E330B0PCKV";

// Meta (Facebook) Pixel ID — the "Step Away Lodging" dataset in Meta Events
// Manager (business portfolio: Step Away Lodging). Overridable via the
// NEXT_PUBLIC_META_PIXEL_ID env var if it ever needs to change without a code edit.
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "1010021918527713";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${brand.domain}`),
  title: {
    default: `${brand.name} — ${brand.tagline}`,
    template: `%s`,
  },
  description:
    "A collection of hand-picked vacation homes and suites on the Oregon Coast — each with a hot tub. Browse our homes and book direct.",
  keywords: [
    "Oregon Coast vacation rentals",
    "Lincoln City vacation rentals",
    "beach house rental Oregon",
    "vacation homes with hot tub",
    "Step Away Lodging",
    "book direct vacation rental",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: `${brand.name} — ${brand.tagline}`,
    description:
      "Hand-picked vacation homes and suites on the Oregon Coast. Browse our homes and book direct.",
    url: `https://${brand.domain}`,
    siteName: brand.name,
    locale: "en_US",
    type: "website",
    // og:image is supplied automatically by app/opengraph-image.png
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} — ${brand.tagline}`,
    description:
      "Hand-picked vacation homes and suites on the Oregon Coast. Browse our homes and book direct.",
    // twitter:image is supplied automatically by app/twitter-image.png
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
        {/* Google Analytics (GA4) */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
        {/* Meta (Facebook) Pixel */}
        {META_PIXEL_ID && (
          <>
            <Script id="meta-pixel" strategy="afterInteractive">
              {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
            </Script>
            <noscript>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                height="1"
                width="1"
                style={{ display: "none" }}
                alt=""
                src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
              />
            </noscript>
          </>
        )}
      </body>
    </html>
  );
}
