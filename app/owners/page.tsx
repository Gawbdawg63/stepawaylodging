import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import OwnerCTA from "@/components/OwnerCTA";
import JsonLd from "@/components/JsonLd";
import { brand } from "@/lib/content";
import { faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Oregon Coast Vacation Rental Property Management | ${brand.name}`,
  description:
    "Full-service vacation rental property management on the Oregon Coast and in Central Oregon — listings, dynamic pricing, bookings, guest care, and professional cleaning. Local, family-owned. Earn more, do less.",
  alternates: { canonical: "/owners" },
};

const services = [
  { title: "Listings & marketing", text: "Professional photos and listings across Airbnb, Vrbo, and your own book-direct website — managed and optimized for you." },
  { title: "Dynamic pricing", text: "We set and adjust nightly rates by season, demand, and events to maximize occupancy and revenue." },
  { title: "Guest care, 24/7", text: "We handle every inquiry, booking, check-in, and question — so you never get the midnight call." },
  { title: "Cleaning & turnovers", text: "Professional housekeeping between every stay, with restocked supplies and a guest-ready home every time." },
  { title: "Maintenance", text: "We coordinate routine upkeep and repairs and keep an eye on your home year-round." },
  { title: "Taxes & accounting", text: "We collect and remit lodging taxes and send you a clear monthly statement with direct-deposit payouts." },
];

const why = [
  { title: "Local & family-owned", text: "Led by Lisa Ward with 30+ years caring for Oregon Coast vacation homes. We live here, and we treat your home like our own." },
  { title: "You earn more", text: "Our book-direct network and lean, local model mean fewer fees skimmed off the top — more of every booking reaches you." },
  { title: "Hands-on, not hands-off", text: "We clean and care for the homes ourselves. Your guests get a five-star stay and your home gets looked after." },
  { title: "Full transparency", text: "A clear monthly statement, direct deposits, and a real person to call — no guessing where your money goes." },
];

const faqs = [
  { q: "Should I hire a vacation rental property manager?", a: "If you'd rather not handle guest messages, bookings, pricing, cleaning, and maintenance yourself — or you live away from your Oregon Coast home — a property manager pays for itself in higher occupancy, better reviews, and your time back. Step Away Lodging handles all of it end to end." },
  { q: "What does Step Away Lodging charge to manage my home?", a: "We offer tiered management plans so you only pay for what you need, from bookings-and-marketing only up to full-service management with professional photography. Rates are a percentage of nightly rental revenue, itemized on your monthly statement. Reach out and we'll walk you through the plan that fits your home." },
  { q: "Which areas do you manage vacation rentals in?", a: "We manage short-term and vacation rentals across the central Oregon Coast — Lincoln City, Lincoln Beach, Depoe Bay, Gleneden Beach, and nearby — and we're expanding into Central Oregon." },
  { q: "Do you manage Airbnb and Vrbo listings, or just book-direct?", a: "Both. We list and manage your home across Airbnb, Vrbo, and other major platforms, and we build you a direct-booking presence so you keep more of each reservation and aren't dependent on any one channel." },
  { q: "How do I get started?", a: "Use our welcome portal to share your home's details — it saves as you go, so there's no rush — and we'll take it from there with a listing plan and timeline. You can also call or text us any time at (541) 921-8885." },
];

export default function OwnersPage() {
  return (
    <div>
      <JsonLd data={faqJsonLd(faqs.map((f) => ({ q: f.q, a: f.a })))} />
      <Header />
      <PageHero
        eyebrow="Vacation rental property management"
        title="Oregon Coast Vacation Rental Property Management"
        subtitle="We manage your vacation rental end to end — listings, pricing, bookings, guest care, and cleaning — so your home earns more while you do less."
      />
      <OwnerCTA />

      {/* WHAT WE HANDLE */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--sand-600)]">Full-service management</p>
          <h2 className="mt-2 font-display text-3xl text-[var(--sea)] sm:text-4xl">Everything we handle for you</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm">
              <h3 className="font-display text-xl text-[var(--sea)]">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/80">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY STEP AWAY */}
      <section className="border-t border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--sand-600)]">Why owners choose us</p>
            <h2 className="mt-2 font-display text-3xl text-[var(--sea)] sm:text-4xl">A local team that treats your home like its own</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {why.map((w) => (
              <div key={w.title} className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm">
                <h3 className="font-display text-xl text-[var(--sea)]">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-[var(--foreground)]/80">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--sand-600)]">Good to know</p>
          <h2 className="mt-2 font-display text-3xl text-[var(--sea)] sm:text-4xl">Property management questions</h2>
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

      {/* Welcome portal entry — for owners coming aboard */}
      <section className="bg-[var(--sea)] text-white">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--sand)]">Ready to get started?</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl">Already coming aboard?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
            Use our welcome portal to share your home&apos;s details, and we&apos;ll take it from there. It saves as you go,
            so there&apos;s no rush to finish in one sitting.
          </p>
          <Link href="/list-your-home" className="mt-7 inline-block rounded-full bg-[var(--sand)] px-8 py-3.5 font-semibold text-white shadow-sm transition hover:bg-[var(--sand-600)]">
            List your home →
          </Link>
        </div>
      </section>

      <Footer subtitle="Property management on the Oregon Coast" />
    </div>
  );
}
