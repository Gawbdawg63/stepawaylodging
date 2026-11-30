import { NextRequest, NextResponse } from "next/server";
import { startBooking } from "@/lib/ownerrez";

export const dynamic = "force-dynamic";

// Starts a booking/inquiry for the dates a guest picked on the rate calendar.
// GET /api/book?slug=heron-house&arrival=2027-01-20&departure=2027-01-23
// Creates an OwnerRez quote for the dates and redirects the guest to its public
// booking page (price + book/inquire). Falls back to the home's booking section
// if the quote can't be created, so the link never dead-ends.
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const slug = p.get("slug")?.trim() ?? "";
  const arrival = p.get("arrival")?.trim() ?? "";
  const departure = p.get("departure")?.trim() ?? "";
  const adults = Math.max(1, Number(p.get("adults") ?? "2") || 2);

  const fallback = new URL(`/homes/${encodeURIComponent(slug)}#book`, req.nextUrl.origin);

  if (!slug || !/^\d{4}-\d{2}-\d{2}$/.test(arrival) || !/^\d{4}-\d{2}-\d{2}$/.test(departure)) {
    return NextResponse.redirect(fallback);
  }

  const bookingUrl = await startBooking(slug, arrival, departure, adults);
  return NextResponse.redirect(bookingUrl ?? fallback.toString());
}
