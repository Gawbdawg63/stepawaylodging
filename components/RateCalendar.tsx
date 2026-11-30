"use client";

import { useEffect, useMemo, useState } from "react";

type RateDay = { date: string; price: number | null; available: boolean };

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const iso = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

function MonthGrid({ year, month, rates, todayIso }: { year: number; month: number; rates: Map<string, RateDay>; todayIso: string }) {
  const firstDay = new Date(year, month, 1).getDay(); // 0 = Sunday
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
          return (
            <div
              key={i}
              className={`flex aspect-square flex-col items-center justify-center rounded-md border text-center ${
                isPast
                  ? "border-transparent text-[var(--muted)]/50"
                  : open
                    ? "border-[var(--border)] bg-white"
                    : "border-transparent bg-[var(--border)]/25 text-[var(--muted)]"
              }`}
            >
              <span className={`text-[11px] leading-none ${open ? "text-[var(--foreground)]" : ""}`}>{day}</span>
              {!isPast && open ? (
                <span className="mt-0.5 text-[10px] font-semibold leading-none text-[var(--sea)] sm:text-[11px]">${info!.price}</span>
              ) : !isPast ? (
                <span className="mt-0.5 text-[10px] leading-none text-[var(--muted)]/60">–</span>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function RateCalendar({ slug }: { slug: string }) {
  const [days, setDays] = useState<RateDay[] | null>(null);
  const [failed, setFailed] = useState(false);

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

  const now = new Date();
  const todayIso = iso(now.getFullYear(), now.getMonth(), now.getDate());
  const months = [0, 1].map((offset) => {
    const base = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    return { year: base.getFullYear(), month: base.getMonth() };
  });

  if (days === null && !failed) {
    return <div className="py-8 text-center text-sm text-[var(--muted)]">Loading nightly rates…</div>;
  }

  const hasRates = (days ?? []).some((d) => d.price != null);
  if (failed || !hasRates) {
    return (
      <div className="py-8 text-center text-sm text-[var(--muted)]">
        Live rates aren&apos;t loading right now — use <a href="#book" className="font-medium text-[var(--sand-600)] underline-offset-2 hover:underline">Check availability</a> above for your exact dates.
      </div>
    );
  }

  return (
    <div>
      <div className="grid gap-8 sm:grid-cols-2">
        {months.map((mo) => (
          <MonthGrid key={`${mo.year}-${mo.month}`} year={mo.year} month={mo.month} rates={rates} todayIso={todayIso} />
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-[var(--muted)]">
        Nightly rates shown per available date · greyed dates are booked or unavailable · minimum-stay and fees apply — your exact total is in the booking form above.
      </p>
    </div>
  );
}
