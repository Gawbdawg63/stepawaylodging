import { NextRequest, NextResponse } from "next/server";
import { getRateCalendar } from "@/lib/ownerrez";

export const dynamic = "force-dynamic";

// Live per-night rates + availability for a home's on-page price calendar.
// GET /api/rate-calendar?slug=heron-house  ->  { days: [{ date, price, available }] }
// Covers from today through ~2.5 months out so the 2-month calendar (plus a peek
// into the following month) always has data.
export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug")?.trim() ?? "";
  if (!slug) return NextResponse.json({ days: [] }, { status: 400 });

  const today = new Date();
  const end = new Date(today);
  end.setDate(end.getDate() + 400); // ~13 months so the calendar can page forward
  const iso = (d: Date) => d.toISOString().slice(0, 10);

  const days = await getRateCalendar(slug, iso(today), iso(end));
  // Only cache a real result. An empty list means the token was unset or
  // OwnerRez hiccuped/rate-limited — never cache that for an hour, or one
  // transient failure blanks a home's calendar until the TTL expires.
  const cache = days.length > 0 ? "public, s-maxage=3600, stale-while-revalidate=86400" : "no-store";
  return NextResponse.json({ days }, { headers: { "Cache-Control": cache } });
}
