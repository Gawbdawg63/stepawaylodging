import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { brand } from "@/lib/content";
import { privacy } from "@/lib/privacy";

export const metadata: Metadata = {
  title: `Privacy Policy — ${brand.name}`,
  description: "What information Step Away Lodging collects, how we use it, and the choices you have.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div>
      <Header />
      <PageHero eyebrow="Your information" title="Privacy Policy" subtitle={`Effective ${privacy.date}`} />

      <section className="mx-auto max-w-3xl px-5 py-14 leading-relaxed text-[var(--muted)] sm:py-16">
        <p>{privacy.intro}</p>
        {privacy.sections.map((s) => (
          <div key={s.title} className="mt-10">
            <h2 className="mb-3 font-display text-2xl text-[var(--sea)]">{s.title}</h2>
            {s.parts.map((p, i) =>
              Array.isArray(p) ? (
                <ul key={i} className="my-3 list-disc space-y-2 pl-6">
                  {p.map((item) => <li key={item}>{item}</li>)}
                </ul>
              ) : (
                <p key={i} className="my-3">{p}</p>
              )
            )}
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
}
