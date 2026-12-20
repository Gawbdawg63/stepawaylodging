import { NextResponse } from "next/server";
import { KINDS, pacificDay, pickTodaysPost, type PostKind } from "@/lib/social/daily-post";
import { claimDay, logToken, markReview, releaseDay, saveDay, usedReviews } from "@/lib/social/log";
import { diagnoseMeta, facebookConfigured, postToFacebookPage, postToInstagram } from "@/lib/social/meta";
import { assetOrigin } from "@/lib/social/origin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

const pacificHour = (now: Date) => Number(new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", hourCycle: "h23", hour: "2-digit" }).format(now));
// A different hour each day, 9am to 6pm, so posts don't land like clockwork.
const sendHour = (day: string) => 9 + ([...day].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 0) % 10);

// One Facebook + Instagram post a day:
//   Mon/Thu a home, Tue something to do here, Wed book direct, Fri who we are
//   (and an invitation to owners), Sat a guest review, Sun a line and a view.
//   Holidays in lib/social/content.ts replace that day's usual post.
//
// Nothing is posted unless SOCIAL_AUTOPOST=on; otherwise this reports what it
// would have posted. Needs FB_PAGE_ID, FB_PAGE_ACCESS_TOKEN and CRON_SECRET.
//   ?check=1            ask Meta whether the connection works (posts nothing)
//   ?dry=1              show the post without posting it
//   ?type=home|local|direct|host|review|inspo   pick the theme
//   ?force=1            post now, ignoring the hour and the once-a-day limit
export async function GET(req: Request): Promise<NextResponse> {
  const q = new URL(req.url).searchParams;
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (q.get("check")) return NextResponse.json({ diagnostic: await diagnoseMeta() });

  const now = new Date();
  const day = pacificDay(now);
  const force = q.get("force") === "1";
  const live = process.env.SOCIAL_AUTOPOST === "on" && q.get("dry") !== "1";
  const forced = KINDS.find((k) => k === q.get("type")) as PostKind | undefined;

  // Later hours retry if an earlier try failed (a failed day is released below).
  if (live && !force && pacificHour(now) < sendHour(day))
    return NextResponse.json({ skipped: `Today's post goes out at ${sendHour(day)}:00 Pacific.` });
  if (live && (!facebookConfigured() || !logToken()))
    return NextResponse.json({ error: "Missing FB_PAGE_ID, FB_PAGE_ACCESS_TOKEN or the Blob token." }, { status: 503 });

  const post = await pickTodaysPost(assetOrigin(req), now, { forced, usedReviews: await usedReviews() });
  if (!live) return NextResponse.json({ mode: "dry run", day, wouldPost: post });

  if (!force && !(await claimDay(day))) return NextResponse.json({ skipped: `Already posted on ${day}.` });

  // Draw every card first: if one fails, post nothing rather than a broken set.
  for (const url of post.images) {
    const res = await fetch(url);
    if (!res.ok) {
      if (!force) await releaseDay(day);
      return NextResponse.json({ error: `Card failed to draw (HTTP ${res.status})`, url }, { status: 502 });
    }
    await res.arrayBuffer();
  }

  // Both always run; one failing (or throwing) must not hide that the other posted.
  const failed = (e: unknown) => ({ ok: false as const, error: String(e) });
  const facebook = await postToFacebookPage(post).catch(failed);
  const instagram = await postToInstagram(post).catch(failed);
  const posted = facebook.ok || Boolean(instagram?.ok);
  if (posted) {
    if (post.reviewId) await markReview(post.reviewId);
    if (!force) await saveDay(day, { kind: post.kind, facebook, instagram });
  } else if (!force) {
    await releaseDay(day);
  }
  // Shows in the Vercel logs, since nobody sees a cron job's response.
  console.log("social-post", JSON.stringify({ posted, day, kind: post.kind, facebook, instagram, ...(facebook.ok && instagram?.ok ? {} : { diagnostic: await diagnoseMeta() }) }));
  return NextResponse.json({ ok: posted, day, kind: post.kind, facebook, instagram }, { status: posted ? 200 : 502 });
}
