"use client";

// Landing-hero panel shown once registrations close: a day-wise task + LIP submission form with a
// countdown to today's deadline. Reuses LIPSubmissionForm (posts to /api/submit). `days` comes from
// the server (daysWithStatus) so the unlocked set is correct.
import { useEffect, useMemo, useState } from "react";
import LIPSubmissionForm from "./LIPSubmissionForm";

const pad = (x) => String(x).padStart(2, "0");

export default function TaskSubmissionPanel({ days = [] }) {
  // Submittable = unlocked days that have a task (Day 1+; Day 0 is pre-work, no submission).
  const selectable = useMemo(() => days.filter((d) => d.n >= 1 && d.status !== "future"), [days]);
  const current = useMemo(
    () => selectable.find((d) => d.status === "today") || selectable[selectable.length - 1] || null,
    [selectable]
  );
  const [slug, setSlug] = useState(current ? current.slug : null);
  useEffect(() => {
    if (current && !slug) setSlug(current.slug);
  }, [current, slug]);

  // Countdown to the end of the current day (next IST midnight) — "today's task closes in…".
  const [left, setLeft] = useState(null);
  useEffect(() => {
    function tick() {
      const now = new Date();
      const ist = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
      const mid = new Date(ist);
      mid.setHours(24, 0, 0, 0);
      setLeft(Math.max(0, mid - ist));
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const hhmmss =
    left == null
      ? "--:--:--"
      : (() => {
          const s = Math.floor(left / 1000);
          return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map(pad).join(":");
        })();

  const selected = selectable.find((d) => d.slug === slug) || current;

  if (!selectable.length || !selected) {
    return (
      <div className="glass-card rounded-lg shadow-xl p-8 min-h-[400px] flex flex-col items-center justify-center text-center">
        <h3 className="font-headline-md text-headline-md mb-2">No tasks open yet</h3>
        <p className="text-body-md text-on-surface-variant">Today&apos;s task will appear here once the day unlocks.</p>
      </div>
    );
  }

  const variant = selected.n === 5 ? "final" : "daily";
  const idx = selectable.findIndex((d) => d.slug === selected.slug);
  const nextLabel = selectable[idx + 1] ? selectable[idx + 1].dayLabel : "the next day";

  return (
    <div className="glass-card rounded-lg shadow-xl overflow-hidden flex flex-col min-h-[600px]">
      {/* Header + countdown */}
      <div className="p-6 border-b border-outline-variant bg-surface-container-low">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-label-sm text-label-sm text-secondary">Submit your work</p>
            <h3 className="font-headline-md text-[20px] leading-tight text-on-surface mt-1">
              {selected.dayLabel}: Task &amp; LIP
            </h3>
          </div>
          <div className="text-right shrink-0">
            <p className="font-label-sm text-label-sm text-on-surface-variant uppercase">Closes in</p>
            <p className="font-headline-md text-[22px] tabular-nums text-primary leading-tight">{hhmmss}</p>
          </div>
        </div>
        {/* Day selector */}
        <div className="flex flex-wrap gap-2 mt-4">
          {selectable.map((d) => (
            <button
              key={d.slug}
              type="button"
              onClick={() => setSlug(d.slug)}
              className={`px-3 py-1.5 rounded font-label-sm text-label-sm transition-colors duration-fast ease-standard ${
                d.slug === selected.slug
                  ? "bg-primary text-on-primary"
                  : "bg-white border border-outline text-on-surface-variant hover:border-primary"
              }`}
            >
              {d.dayLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Form — remounts when the day changes so it resets */}
      <div className="p-6 flex-1">
        <LIPSubmissionForm key={selected.slug} daySlug={selected.slug} variant={variant} nextLabel={nextLabel} />
      </div>
    </div>
  );
}
