import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProperty, brand } from "@/lib/content";

// Homes that have a digital welcome booklet at public/welcome/<slug>.pdf
const BOOKLETS = new Set<string>([
  "ocean-peak-ridge",
  "heron-house",
  "searenity-now",
  "ebb-and-flow",
  "americana",
  "americanas-paris-suite",
  "barefoot-bungalow",
  "barefoot-carriage-house",
  "beach-bungalow-by-the-sea",
]);

export function generateStaticParams() {
  return [...BOOKLETS].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const name = getProperty(slug)?.name ?? "Your Stay";
  return {
    title: `Welcome Guide — ${name} | ${brand.name}`,
    description: `Your digital welcome guide for ${name} — WiFi, house rules, check-out, local tips, and safety info.`,
    robots: { index: false, follow: false },
  };
}

export default async function WelcomePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!BOOKLETS.has(slug)) notFound();
  const name = getProperty(slug)?.name ?? "your home";
  const pdf = `/welcome/${slug}.pdf`;

  // Maxwell's direct line only fronts the three Step Away–managed homes;
  // the other homes use the main Step Away number.
  const MAXWELL_HOMES = new Set(["heron-house", "searenity-now", "ocean-peak-ridge"]);
  const phoneDisplay = MAXWELL_HOMES.has(slug) ? "(541) 961-4703" : "(541) 921-8885";
  const phoneTel = MAXWELL_HOMES.has(slug) ? "+15419614703" : "+15419218885";

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--sea)] px-5 py-14 text-center text-white">
      <div className="w-full max-w-md">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--sand)]">Step Away Lodging</p>
        <h1 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">Welcome to {name}</h1>
        <p className="mx-auto mt-4 max-w-sm text-base leading-relaxed text-white/80">
          We&apos;re so glad you&apos;re here. Everything you need for a great stay is in your guest guide.
        </p>

        <a
          href={pdf}
          target="_blank"
          rel="noopener"
          className="mt-9 inline-block w-full rounded-full bg-[var(--sand)] px-8 py-4 text-lg font-semibold text-white shadow-md transition hover:bg-[var(--sand-600)]"
        >
          Open your Welcome Guide →
        </a>

        <p className="mt-5 text-sm text-white/60">Opens as a guide you can read or save (PDF)</p>

        <div className="mx-auto mt-9 max-w-xs rounded-2xl bg-white/10 p-5 text-sm text-white/85 ring-1 ring-white/15">
          <p className="font-semibold text-[var(--sand)]">Inside your guide</p>
          <p className="mt-2 leading-relaxed">WiFi &amp; home details · House rules · Check-in &amp; check-out · Local things to do · Food &amp; drink · Safety &amp; tsunami info</p>
        </div>

        <div className="mt-9 text-sm text-white/80">
          <p>Need anything during your stay?</p>
          <a href={`tel:${phoneTel}`} className="mt-1 inline-block font-display text-2xl text-white">{phoneDisplay}</a>
          <p className="mt-1 text-white/60">Call or text us anytime</p>
        </div>
      </div>
    </main>
  );
}
