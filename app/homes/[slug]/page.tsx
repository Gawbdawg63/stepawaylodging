import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PropertyPage from "@/components/PropertyPage";
import JsonLd from "@/components/JsonLd";
import { properties, getProperty, brand, bedLabel } from "@/lib/content";
import { propertyJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { getReviews, reviewMatchesHome } from "@/lib/reviews";

const num = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = getProperty(slug);
  if (!property) return { title: brand.name };
  const specs = `Sleeps ${property.stats.sleeps} · ${bedLabel(property.stats.bedrooms)} · ${num(property.stats.bathrooms)} ba`;
  const description = `${property.headline} ${specs}. In ${property.location}. Book direct with ${brand.name}.`;
  return {
    title: `${property.name} — ${property.location} | ${brand.name}`,
    description,
    alternates: { canonical: `/homes/${property.slug}` },
    openGraph: {
      title: `${property.name} — ${brand.name}`,
      description,
      url: `/homes/${property.slug}`,
      siteName: brand.name,
      locale: "en_US",
      type: "website",
      images: [{ url: `/${property.card}`, width: 1200, height: 630, alt: property.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${property.name} — ${brand.name}`,
      description,
      images: [`/${property.card}`],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getProperty(slug);
  if (!property) notFound();

  const { average, count, reviews } = await getReviews();
  const homeReviews = reviews.filter((rv) => reviewMatchesHome(rv.property, property.name));
  const schemaReviews = (homeReviews.length ? homeReviews : reviews).slice(0, 5);

  return (
    <>
      <JsonLd data={propertyJsonLd(property, { average, count, reviews: schemaReviews })} />
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Our Homes", path: "/homes" },
        { name: property.name, path: `/homes/${property.slug}` },
      ])} />
      <PropertyPage property={property} />
    </>
  );
}
