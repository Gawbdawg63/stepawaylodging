import "server-only";

import { createHash } from "node:crypto";
import { brand, properties } from "@/lib/content";
import { getReviews, reviewMatchesHome, type Review } from "@/lib/reviews";
import { homeCoverPhotos } from "@/lib/social/cards";
import { DIRECT, HOLIDAYS, HOMES, HOST, INSPO, LOCAL, TOPICS, type SocialHome } from "@/lib/social/content";

// Works out today's post from the date alone (no database): the weekday sets
// the theme, the week number sets which entry and which design.

export const KINDS = ["home", "local", "direct", "host", "review", "inspo"] as const;
export type PostKind = (typeof KINDS)[number] | "holiday" | "topic";
const KIND_BY_DAY: PostKind[] = ["inspo", "home", "local", "direct", "home", "host", "review"]; // Sun..Sat

export type TodaysPost = {
  kind: PostKind;
  images: string[]; // 1 = single post, 2+ = carousel
  caption: string;
  reviewId?: string; // set for a review, so it is never posted twice
};

/** Today in Oregon, "YYYY-MM-DD". */
export const pacificDay = (now: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(now);

const turn = <T,>(arr: readonly T[], i: number): T => arr[i % arr.length]!;

export const findHome = (slug: string) => properties.find((p) => p.slug === slug)!;
export const reviewId = (r: Review) => createHash("sha1").update(`${r.author}|${r.date}|${r.body}`).digest("hex").slice(0, 12);

/** Short, all praise, a finished thought, about one of our homes, no other brand named. */
export function usableReview(r: Review): SocialHome | undefined {
  const b = r.body;
  if (r.stars < 5 || b.length < 60 || b.length > 240) return;
  if (!/^[A-Z]/.test(b) || !/[.!?]$/.test(b) || /bella beach|https?:|response from/i.test(b)) return;
  if (/\b(but|however|although|except|unfortunately|needs?|wish|should|issues?|problems?|broken|dirty|noisy|missing|not|\w+n['’]t)\b/i.test(b)) return;
  return HOMES.find((h) => reviewMatchesHome(r.property, findHome(h.slug).name));
}

export async function pickTodaysPost(
  origin: string,
  now: Date,
  opts: { forced?: PostKind; usedReviews?: Set<string> } = {},
): Promise<TodaysPost> {
  const day = new Date(`${pacificDay(now)}T00:00:00Z`);
  const week = Math.floor((day.getTime() / 864e5 + 3) / 7); // weeks start Monday
  const kind = opts.forced ?? KIND_BY_DAY[day.getUTCDay()]!;

  const card = (q: Record<string, string | number>) => `${origin}/api/social/card?${new URLSearchParams(Object.entries(q).map(([k, v]) => [k, String(v)]))}`;
  const tags = (...t: string[]) => ["stepawaylodging", "oregoncoast", "lincolncityoregon", ...t].map((x) => `#${x}`).join(" ");
  const say = (...parts: string[]) => parts.join("\n\n");

  const date = pacificDay(now).slice(5);
  const holiday = opts.forced ? undefined : HOLIDAYS[date];
  if (holiday)
    return { kind: "holiday", images: [card({ type: "holiday", id: date })], caption: say(holiday.caption, tags(...holiday.tags)) };

  const today = pacificDay(now);
  const topic = opts.forced ? undefined : TOPICS[today];
  if (topic) {
    const p = findHome(topic.home);
    const h = HOMES.find((x) => x.slug === topic.home)!;
    const s = Object.keys(TOPICS).indexOf(today);
    return {
      kind: "topic",
      images: [
        card({ type: "topic", id: today, s }),
        card({ type: "tips", id: today, s }),
        card({ type: "home", id: h.slug, s }),
        ...[1, 2, 4].filter((k) => k >= homeCoverPhotos(s)).map((k) => card({ type: "photo", id: h.slug, p: k })),
        card({ type: "details", id: h.slug, s }),
      ],
      caption: say(topic.caption, `🏡 ${topic.stay}\nSleeps ${p.stats.sleeps}.`, "Check dates and book with us at stepawaylodging.com (link in bio)", tags(...topic.tags)),
    };
  }

  if (kind === "local") {
    const inSeason = LOCAL.map((_, i) => i).filter((i) => LOCAL[i]!.months?.includes(day.getUTCMonth() + 1) ?? true);
    const i = turn(inSeason, week);
    return { kind, images: [card({ type: "local", i, s: week })], caption: say(LOCAL[i]!.caption, "Stay close by: stepawaylodging.com (link in bio)", tags("visitlincolncity", "oregoncoastlife", "thingstodo")) };
  }
  if (kind === "direct") {
    const i = week % DIRECT.length;
    return { kind, images: [card({ type: "direct", i })], caption: say(DIRECT[i]!.caption, "See the homes at stepawaylodging.com (link in bio)", tags("bookdirect", "beachhouse", "vacationrental")) };
  }
  if (kind === "host") {
    const i = week % HOST.length;
    const h = HOST[i]!;
    return {
      kind, images: [card({ type: "host", i })],
      caption: say(h.caption, h.owners ? `Call ${brand.phone} or visit stepawaylodging.com/owners` : "Meet us at stepawaylodging.com (link in bio)", h.owners ? tags("vacationrentalmanagement", "propertymanagement", "vacationhomeowner") : tags("familybusiness", "smallbusiness", "vacationrental")),
    };
  }
  if (kind === "inspo") {
    const i = week % INSPO.length;
    return { kind, images: [card({ type: "inspo", i, s: week })], caption: say(INSPO[i]!.caption, "Find your spot at stepawaylodging.com (link in bio)", tags("beachvibes", "pnwonderland", "coastalliving")) };
  }
  if (kind === "review") {
    const { reviews } = await getReviews();
    const r = reviews.find((x) => usableReview(x) && !opts.usedReviews?.has(reviewId(x)));
    if (r) {
      const id = reviewId(r);
      const home = usableReview(r)!;
      return {
        kind, reviewId: id,
        images: [card({ type: "review", id, s: week }), ...[1, 2, 4].map((p) => card({ type: "photo", id: home.slug, p }))],
        caption: say(`“${r.body}”\n${r.author}, who stayed at ${findHome(home.slug).name}`, "Thank you. This is why we do it. 💛", "See this home at stepawaylodging.com (link in bio)", tags("guestreview", "beachhouse", "bookdirect")),
      };
    }
    // Every current review has been used: show a home instead.
  }

  // Monday and Thursday are separate turns, so no home comes up twice in a row.
  const n = week * 2 + (day.getUTCDay() >= 4 || day.getUTCDay() === 0 ? 1 : 0);
  const h = turn(HOMES, n);
  const p = findHome(h.slug);
  const cover = homeCoverPhotos(n);
  const slides = h.photos.map((_, k) => k).slice(cover).slice(0, 5);
  return {
    kind: "home",
    images: [
      card({ type: "home", id: h.slug, s: n }),
      ...slides.map((k) => card({ type: "photo", id: h.slug, p: k })),
      card({ type: "details", id: h.slug, s: n }),
    ],
    caption: say(
      turn(h.hooks, Math.floor(n / HOMES.length)),
      `📍 ${p.name}, ${p.location}\n🛏️ Sleeps ${p.stats.sleeps}, ${p.stats.bedrooms} bedroom${p.stats.bedrooms === 1 ? "" : "s"}, ${p.stats.bathrooms} bath${p.stats.bathrooms === 1 ? "" : "s"}\n♨️ ${h.perks.slice(0, 3).join(", ")}`,
      "Check dates and book with us at stepawaylodging.com (link in bio)",
      tags("beachhouse", "vacationrental", "hottub", "bookdirect"),
    ),
  };
}
