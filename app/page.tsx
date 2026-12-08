import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import TrustStrip from "@/components/TrustStrip";
import BookDirect from "@/components/BookDirect";
import EmailSignup from "@/components/EmailSignup";
import MobileCTA from "@/components/MobileCTA";
import LastMinute from "@/components/LastMinute";
import HomesWalkHero, { type WalkHome } from "@/components/HomesWalkHero";
import { brand, properties, bedLabel } from "@/lib/content";
import { siteJsonLd, faqJsonLd } from "@/lib/seo";
import { getReviews } from "@/lib/reviews";

export const metadata: Metadata = {
  title: "Lincoln City Vacation Rentals with Hot Tubs | Step Away Lodging",
  description:
    "Hand-picked Lincoln City vacation rentals on the Oregon Coast — each with a private hot tub. Book direct with a local, family-owned team for better rates and no platform fees.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Lincoln City Vacation Rentals with Hot Tubs | Step Away Lodging",
    description:
      "Hand-picked coastal homes and suites near Lincoln City, each with a hot tub. Browse our homes and book direct.",
    url: `https://${brand.domain}`,
    type: "website",
  },
};

const num = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

const explore = [
  { href: "/homes", title: "Our Homes", text: "Browse all 7 coastal homes and suites, each with a hot tub." },
  { href: "/lincoln-city-vacation-rentals", title: "Lincoln City Rentals", text: "Homes in Olivia Beach and on Siletz Bay, each with a hot tub." },
  { href: "/oregon-coast-rentals-with-hot-tub", title: "Hot Tub Rentals", text: "Every home has a private hot tub — browse the whole collection." },
  { href: "/lincoln-beach-vacation-rentals", title: "Lincoln Beach Rentals", text: "Cozy cottages and family homes toward Depoe Bay." },
  { href: "/events", title: "Lincoln City Events", text: "Kite festivals, glass-float hunts, and more all year long." },
  { href: "/central-oregon", title: "Central Oregon", text: "We're expanding inland — and looking for homes to manage." },
  { href: "/blog", title: "The Journal", text: "Local guides and tips for the central Oregon coast." },
];

// Answer-first FAQ — shown on the page and emitted as FAQPage structured data,
// so AI answer engines (ChatGPT, Perplexity, Google AI Overviews) can cite it.
const faqs = [
  { q: "Where are Step Away Lodging's vacation homes located?", a: "Our homes are on Oregon's central coast, primarily in Lincoln City — including the Olivia Beach and Roads End neighborhoods — with nearby homes toward Lincoln Beach and Depoe Bay. We're also expanding into Central Oregon." },
  { q: "Do all of the homes have a hot tub?", a: "Yes. Every home in the Step Away Lodging collection includes a private hot tub." },
  { q: "Can I book directly instead of through Airbnb or Vrbo?", a: "Yes. You can book any of our homes directly at stepawaylodging.com — usually at better rates, with no extra platform service fees, and a local family to help you." },
  { q: "How many homes do you have, and how many people do they sleep?", a: "We currently offer seven hand-picked homes and suites, sleeping from two guests in our romantic suites up to ten in our larger family homes." },
  { q: "Are the homes pet-friendly?", a: "Several of our homes are pet-friendly. Look for the pet-friendly note on each home's page. A simple pet policy applies: one dog, 50 lb limit, leashed and not left unattended." },
  { q: "Is Step Away Lodging family-owned?", a: "Yes. We're a family-owned and operated business led by Lisa Ward, with more than 30 years of experience caring for Oregon Coast vacation homes." },
  { q: "Do you manage vacation homes for owners?", a: "Yes. We provide full-service vacation-rental property management on the Oregon Coast and in Central Oregon — listings, guest care, cleaning, and pricing, all handled. Visit our For Owners page to learn more." },
  { q: "How do I contact Step Away Lodging?", a: "Call or text (541) 921-8885, email stay@stepawaylodging.com, or send an inquiry from any home's page. We're a local team and happy to help you choose the right home." },
];

export default async function Home() {
  const featured = properties.slice(0, 3);
  // Sharper, hero-only versions of a home's main photo, where we have one.
  const heroPhotos: Record<string, string> = { "searenity-now": "homes/searenity-now/hero.jpg" };
  // Ebb and Flow leads the hero walk; the rest follow in their usual order.
  const walkOrder = [...properties].sort((a, b) => Number(b.slug === "ebb-and-flow") - Number(a.slug === "ebb-and-flow"));
  const walkHomes: WalkHome[] = walkOrder.map((p) => ({
    slug: p.slug,
    name: p.name,
    location: p.location,
    photo: heroPhotos[p.slug] ?? p.photos[0]?.file ?? p.card,
    sleeps: p.stats.sleeps,
    bedrooms: p.stats.bedrooms,
    bathrooms: p.stats.bathrooms,
    hotTub: p.amenities?.some((a) => /hot tub/i.test(a)) ?? false,
  }));
  const { average, count, reviews } = await getReviews();

  return (
    <div id="top" className="pb-20 md:pb-0">
      <JsonLd data={siteJsonLd(average, count)} />
      <JsonLd data={faqJsonLd(faqs.map((f) => ({ q: f.q, a: f.a })))} />
      <Header />

      {/* HERO — a short tour of every home that plays after the first scroll */}
      <HomesWalkHero homes={walkHomes}>
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.28em] text-white/70">Lincoln City · Oregon Coast</p>
        <h1 className="font-display text-5xl leading-[1.05] sm:text-6xl md:text-7xl">Step Away Lodging</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-white/85">
          Hand-picked Lincoln City vacation rentals — coastal homes and suites, each with a private hot tub, on Oregon&apos;s central coast. Book direct.
        </p>
        {average && count && (
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white ring-1 ring-white/20 backdrop-blur">
            <span className="text-[var(--sand)]">★★★★★</span>
            <span>{average} from {count} guest reviews</span>
          </div>
        )}
        <div className="mt-10">
          <SearchBar />
        </div>
        <div className="mt-5">
          <Link href="/homes" className="text-sm font-semibold text-white/85 underline-offset-4 transition hover:text-white hover:underline">or browse all {properties.length} homes →</Link>
        </div>
      </HomesWalkHero>

      <TrustStrip average={average} count={count} />

      {/* FEATURED HOMES */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--sand-600)]">Featured stays</p>
            <h2 className="mt-2 font-display text-3xl text-[var(--sea)] sm:text-4xl">A few of our homes</h2>
          </div>
          <Link href="/homes" className="font-semibold text-[var(--sand-600)] transition hover:text-[var(--sea)]">View all {properties.length} homes →</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <Link key={p.slug} href={`/homes/${p.slug}`} className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={`/${p.card}`} alt={p.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded-full bg-[var(--sea)]/90 px-3 py-1 text-xs font-medium text-white backdrop-blur">{p.location}</span>
                {average && (
                  <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-[var(--sea)] shadow-sm backdrop-blur">★ {average}</span>
                )}
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl text-[var(--sea)]">{p.name}</h3>
                <div className="mt-1 text-sm text-[var(--muted)]">Sleeps {p.stats.sleeps} · {bedLabel(p.stats.bedrooms)} · {num(p.stats.bathrooms)} ba</div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--foreground)]/80">{p.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <Reviews heading="Loved by our guests" average={average} count={count} reviews={reviews} />

      {/* BOOK DIRECT */}
      <BookDirect />

      {/* EXPLORE */}
      <section className="border-t border-[var(--border)] bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <h2 className="mb-10 text-center font-display text-3xl text-[var(--sea)] sm:text-4xl">Explore Step Away Lodging</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {explore.map((c) => (
              <Link key={c.href} href={c.href} className="group rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition hover:-translate-y-1 hover:shadow-md">
                <h3 className="font-display text-xl text-[var(--sea)]">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{c.text}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-[var(--sand-600)] transition group-hover:text-[var(--sea)]">Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LAST-MINUTE */}
      <LastMinute />

      {/* FAQ — answer-first, mirrors the FAQPage structured data */}
      <section id="faq" className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--sand-600)]">Good to know</p>
          <h2 className="mt-2 font-display text-3xl text-[var(--sea)] sm:text-4xl">Frequently asked questions</h2>
        </div>
        <dl className="divide-y divide-[var(--border)]">
          {faqs.map((f) => (
            <div key={f.q} className="py-5">
              <dt className="font-display text-lg text-[var(--sea)]">{f.q}</dt>
              <dd className="mt-2 leading-relaxed text-[var(--foreground)]/85">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <EmailSignup />

      <Footer subtitle={brand.tagline} />
      <MobileCTA />
    </div>
  );
}
