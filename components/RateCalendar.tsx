"use client";

import { useEffect, useMemo, useState } from "react";
import type { OwnerRezWidgetConfig } from "@/lib/content";

type RateDay = { date: string; price: number | null; available: boolean };

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const iso = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const nightsBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
const pretty = (isoDate: string) => {
  const [y, m, d] = isoDate.split("-").map(Number);
  return `${MONTH_NAMES[m - 1].slice(0, 3)} ${d}, ${y}`;
};

function MonthGrid({
  year,
  month,
  rates,
  todayIso,
  arrival,
  departure,
  onPick,
}: {
  year: number;
  month: number;
  rates: Map<string, RateDay>;
  todayIso: string;
  arrival: string | null;
  departure: string | null;
  onPick: (date: string) => void;
}) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  return (
    <div className="w-full">
      <div className="mb-3 text-center font-display text-lg text-[var(--sea)]">
        {MONTH_NAMES[month]} {year}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((w, i) => (
          <div key={i} className="pb-1 text-center text-[11px] font-semibold uppercase tracking-wide text-[var(--muted)]">
            {w}
          </div>
        ))}
        {cells.map((day, i) => {
          if (day === null) return <div key={i} />;
          const date = iso(year, month, day);
          const info = rates.get(date);
          const isPast = date < todayIso;
          const open = !!info && info.available && info.price != null;
          const isArrival = date === arrival;
          const isDeparture = date === departure;
          const inRange = !!arrival && !!departure && date > arrival && date < departure;
          const selected = isArrival || isDeparture;

          const base = "flex aspect-square flex-col items-center justify-center rounded-md border text-center transition";
          let look: string;
          if (isPast) look = "border-transparent text-[var(--muted)]/50";
          else if (selected) look = "border-[var(--sea)] bg-[var(--sea)] text-white";
          else if (inRange) look = "border-[var(--sea-100)] bg-[var(--sea-100)] text-[var(--sea)]";
          else if (open) look = "border-[var(--border)] bg-white hover:border-[var(--sea)] hover:bg-[var(--sea-100)] cursor-pointer";
          else look = "border-transparent bg-[var(--border)]/25 text-[var(--muted)]";

          const priceColor = selected ? "text-white" : "text-[var(--sea)]";

          return (
            <button
              key={i}
              type="button"
              disabled={!open}
              onClick={() => open && onPick(date)}
              className={`${base} ${look} ${open ? "" : "cursor-default"}`}
              aria-label={open ? `${date}, $${info!.price} per night` : date}
            >
              <span className={`text-[11px] leading-none ${selected ? "text-white" : open ? "text-[var(--foreground)]" : ""}`}>{day}</span>
              {!isPast && open ? (
                <span className={`mt-0.5 text-[10px] font-semibold leading-none sm:text-[11px] ${priceColor}`}>${info!.price}</span>
              ) : !isPast ? (
                <span className="mt-0.5 text-[10px] leading-none text-[var(--muted)]/60">–</span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function RateCalendar({ slug, ownerRez }: { slug: string; ownerRez: OwnerRezWidgetConfig }) {
  const [days, setDays] = useState<RateDay[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [arrival, setArrival] = useState<string | null>(null);
  const [departure, setDeparture] = useState<string | null>(null);
  const [monthOffset, setMonthOffset] = useState(0); // which 2-month window is shown

  useEffect(() => {
    let active = true;
    fetch(`/api/rate-calendar?slug=${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("bad response"))))
      .then((d: { days?: RateDay[] }) => {
        if (active) setDays(Array.isArray(d.days) ? d.days : []);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const rates = useMemo(() => {
    const m = new Map<string, RateDay>();
    (days ?? []).forEach((d) => m.set(d.date, d));
    return m;
  }, [days]);

  function pick(date: string) {
    // First click, or restart after a full range → set check-in.
    if (!arrival || (arrival && departure)) {
      setArrival(date);
      setDeparture(null);
      return;
    }
    // Second click earlier than check-in → treat as a new check-in.
    if (date <= arrival) {
      setArrival(date);
      return;
    }
    setDeparture(date);
  }

  const now = new Date();
  const todayIso = iso(now.getFullYear(), now.getMonth(), now.getDate());

  // Furthest month we can page to, from the last date the API returned.
  const lastDate = (days ?? []).reduce((m, d) => (d.date > m ? d.date : m), "");
  const maxOffset = (() => {
    if (!lastDate) return 0;
    const [ly, lm] = lastDate.split("-").map(Number);
    const diff = (ly - now.getFullYear()) * 12 + (lm - 1 - now.getMonth());
    return Math.max(0, diff - 1); // the last pair starts one month before the final month
  })();
  const offset = Math.min(monthOffset, maxOffset);

  const months = [offset, offset + 1].map((o) => {
    const base = new Date(now.getFullYear(), now.getMonth() + o, 1);
    return { year: base.getFullYear(), month: base.getMonth() };
  });

  if (days === null && !failed) {
    return <div className="py-8 text-center text-sm text-[var(--muted)]">Loading nightly rates…</div>;
  }

  const hasRates = (days ?? []).some((d) => d.price != null);
  if (failed || !hasRates) {
    return (
      <div className="py-8 text-center text-sm text-[var(--muted)]">
        Live rates aren&apos;t loading right now — use <a href="#book" className="font-medium text-[var(--sand-600)] underline-offset-2 hover:underline">Check availability</a> below for your exact dates.
      </div>
    );
  }

  const nights = arrival && departure ? nightsBetween(arrival, departure) : 0;

  // Where "start a booking" goes. With a direct-booking token we deep-link to a
  // date-pre-filled quote; otherwise we open the property's booking/inquiry form.
  const bookingUrl =
    arrival && departure
      ? ownerRez.bookingToken
        ? `https://booking.ownerrez.com/request?property=${ownerRez.bookingToken}&arrival=${arrival}&departure=${departure}&adults=2`
        : `https://app.ownerrez.com/widgets/${ownerRez.widgetId}?view=form&propertyKey=${ownerRez.propertyId ?? ""}`
      : null;

  return (
    <div>
      {/* Month paging */}
      <div className="mb-5 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setMonthOffset((o) => Math.max(0, o - 2))}
          disabled={offset === 0}
          className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--sea)] transition hover:bg-[var(--sea-100)] disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent"
          aria-label="Earlier months"
        >
          ‹ Earlier
        </button>
        <span className="text-sm font-medium text-[var(--muted)]">
          {MONTH_NAMES[months[0].month].slice(0, 3)}–{MONTH_NAMES[months[1].month].slice(0, 3)} {months[1].year}
        </span>
        <button
          type="button"
          onClick={() => setMonthOffset((o) => Math.min(maxOffset, o + 2))}
          disabled={offset >= maxOffset}
          className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--sea)] transition hover:bg-[var(--sea-100)] disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent"
          aria-label="Later months"
        >
          Later ›
        </button>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        {months.map((mo) => (
          <MonthGrid
            key={`${mo.year}-${mo.month}`}
            year={mo.year}
            month={mo.month}
            rates={rates}
            todayIso={todayIso}
            arrival={arrival}
            departure={departure}
            onPick={pick}
          />
        ))}
      </div>

      {/* Selection → start the inquiry/booking, pre-filled with the chosen dates */}
      <div className="mt-8 rounded-2xl border border-[var(--border)] bg-white p-5 text-center shadow-sm sm:p-6">
        {!arrival ? (
          <p className="text-sm text-[var(--muted)]">Tap a date to set your <strong className="text-[var(--foreground)]">check-in</strong>, then tap your check-out date to start a booking or inquiry.</p>
        ) : !departure ? (
          <p className="text-sm text-[var(--foreground)]">
            Check-in <strong>{pretty(arrival)}</strong> — now tap your <strong className="text-[var(--sea)]">check-out</strong> date.
            <button type="button" onClick={() => setArrival(null)} className="ml-2 text-[var(--sand-600)] underline-offset-2 hover:underline">reset</button>
          </p>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <p className="text-[var(--foreground)]">
              <strong>{pretty(arrival)}</strong> → <strong>{pretty(departure)}</strong>
              <span className="ml-2 text-sm text-[var(--muted)]">· {nights} night{nights === 1 ? "" : "s"}</span>
              <button
                type="button"
                onClick={() => {
                  setArrival(null);
                  setDeparture(null);
                }}
                className="ml-3 text-sm text-[var(--sand-600)] underline-offset-2 hover:underline"
              >
                clear
              </button>
            </p>
            <a
              href={bookingUrl ?? "#book"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-[var(--sand)] px-8 py-3.5 font-semibold text-white shadow-sm transition hover:bg-[var(--sand-600)]"
            >
              {ownerRez.bookingToken ? "See price & book these dates →" : "Request these dates →"}
            </a>
            <p className="text-xs text-[var(--muted)]">
              {ownerRez.bookingToken
                ? "Opens your quote for these exact dates — book instantly or send an inquiry."
                : "Opens the booking form — confirm these dates to book or send an inquiry."}
            </p>
          </div>
        )}
      </div>

      <p className="mt-6 text-center text-xs text-[var(--muted)]">
        Nightly rates shown per available date · greyed dates are booked or unavailable · minimum-stay and fees apply.
      </p>
    </div>
  );
}
