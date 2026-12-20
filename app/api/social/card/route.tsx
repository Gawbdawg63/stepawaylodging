import { ImageResponse } from "next/og";
import sharp from "sharp";
import type { ReactElement } from "react";
import { brand } from "@/lib/content";
import { getReviews } from "@/lib/reviews";
import { loadGoogleFont } from "@/lib/social/fonts";
import { H, W, detailsCard, holidayCard, homeCard, inspoCard, localCard, messageCard, reviewCard, tipsCard, type Photo } from "@/lib/social/cards";
import { DIRECT, HOLIDAYS, HOMES, HOST, INSPO, LOCAL, TOPICS } from "@/lib/social/content";
import { findHome, reviewId, usableReview } from "@/lib/social/daily-post";
import { assetOrigin } from "@/lib/social/origin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

async function asset(origin: string, path: string): Promise<Buffer> {
  const res = await fetch(`${origin}/${path}`);
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}
async function crop(origin: string, photo: string, w: number, h: number) {
  const [path, side] = photo.split("@");
  return sharp(await asset(origin, path!)).rotate().resize(w, h, { fit: "cover", position: side ?? "attention" }).jpeg({ quality: 88 }).toBuffer();
}

// The logo file is white; recolour it for light backgrounds by its alpha.
async function logos(origin: string) {
  const white = await sharp(await asset(origin, "logo.png")).resize(900).png().toBuffer();
  const { width, height } = await sharp(white).metadata();
  const sea = await sharp({ create: { width: width!, height: height!, channels: 4, background: "#14494a" } })
    .composite([{ input: white, blend: "dest-in" }]).png().toBuffer();
  const uri = (b: Buffer) => `data:image/png;base64,${b.toString("base64")}`;
  return { white: uri(white), sea: uri(sea) };
}

const jpeg = (b: Buffer) => new Response(new Uint8Array(b), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=3600" } });
const notFound = () => new Response("Not found", { status: 404 });

// GET /api/social/card?type=home|details|photo|local|direct|host|review|inspo|holiday|topic|tips
//   &id=<home slug, review id, holiday or topic date>  &i=<entry>  &s=<design>  &p=<photo>
// Public, because Facebook and Instagram fetch it. Only ever draws our own
// photos and words, chosen by index.
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const type = q.get("type") ?? "home";
  const id = q.get("id") ?? "";
  const num = (k: string) => Math.max(0, Math.trunc(Number(q.get(k))) || 0);
  const style = num("s");
  const origin = assetOrigin(req);
  const photos = (paths: readonly string[]): Photo => async (k, w, h) =>
    `data:image/jpeg;base64,${(await crop(origin, paths[k] ?? paths[0]!, w, h)).toString("base64")}`;

  const home = HOMES.find((h) => h.slug === id);
  if (type === "photo") {
    const path = home?.photos[num("p")];
    return path ? jpeg(await crop(origin, path, W, H)) : notFound();
  }

  const logo = await logos(origin);
  let el: ReactElement;
  if (type === "local" || type === "inspo" || type === "direct" || type === "host") {
    const i = num("i");
    if (type === "local") {
      const d = LOCAL[i];
      if (!d) return notFound();
      el = await localCard(style, d, photos([d.photo]), logo);
    } else if (type === "inspo") {
      const d = INSPO[i];
      if (!d) return notFound();
      el = await inspoCard(style, d.line, photos([d.photo]), logo);
    } else {
      const d = type === "direct" ? DIRECT[i] : HOST[i];
      if (!d) return notFound();
      el = await messageCard(d.layout, photos([d.photo]), logo, brand.phone);
    }
  } else if (type === "topic" || type === "tips") {
    const d = Object.hasOwn(TOPICS, id) ? TOPICS[id] : undefined;
    if (!d) return notFound();
    const pic = photos([d.photo]);
    el = type === "topic" ? await localCard(style, d, pic, logo) : await tipsCard(style, d.tipsTitle, d.tips, logo);
  } else if (type === "holiday") {
    const d = Object.hasOwn(HOLIDAYS, id) ? HOLIDAYS[id] : undefined;
    if (!d) return notFound();
    el = await holidayCard(d.layout, photos([d.photo]), logo);
  } else if (type === "review") {
    const r = (await getReviews()).reviews.find((x) => reviewId(x) === id);
    const h = r && usableReview(r);
    if (!r || !h) return notFound();
    el = await reviewCard(style, { quote: r.body, who: r.author, home: findHome(h.slug).name }, photos(h.photos), logo);
  } else {
    if (!home) return notFound();
    const p = findHome(home.slug);
    const data = { name: p.name, place: p.location, sleeps: p.stats.sleeps, beds: p.stats.bedrooms, baths: p.stats.bathrooms };
    el = type === "details" ? await detailsCard(style, data, home.perks, logo) : await homeCard(style, data, photos(home.photos), logo);
  }

  const [fraunces, inter, interBold] = await Promise.all([loadGoogleFont("Fraunces", 500), loadGoogleFont("Inter", 400), loadGoogleFont("Inter", 600)]);
  // `next dev` runs the image optimizer in this same process, and it switches off
  // the SVG loader that next/og draws with. On Vercel the two run separately.
  if (process.env.NODE_ENV === "development") sharp.unblock({ operation: ["VipsForeignLoadSvg"] });
  const png = new ImageResponse(el, {
    width: W, height: H,
    fonts: [
      { name: "Fraunces", data: fraunces, weight: 500, style: "normal" },
      { name: "Inter", data: inter, weight: 400, style: "normal" },
      { name: "InterB", data: interBold, weight: 600, style: "normal" },
    ],
  });
  return jpeg(await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 90 }).toBuffer()); // Instagram only takes JPEG
}
