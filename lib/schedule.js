// Cohort schedule — the single config that drives the bootcamp hub, day pages, and prev/next nav.
//
// ┌─────────────────────────────────────────────────────────────────────────────────────────┐
// │  CHANGE ONLY THIS to reschedule the whole cohort:                                         │
// │     COHORT_START_DATE = the date of DAY 1 (ISO, YYYY-MM-DD).                               │
// │  Every day's unlock date + display label is computed from it via each day's `offset`.     │
// └─────────────────────────────────────────────────────────────────────────────────────────┘
//
// Gating is AUTOMATIC: the lock/unlock state is computed from the current date in IST at request
// time (see dayStatus). Commit all content up front, deploy once, and days open on their date.

export const COHORT_START_DATE = "2026-06-20"; // ← Day 1. Update this one value to reschedule.

// THE RULE: Day N opens (N − 1) days after Day 1.
//   Day 0 (pre-work) → start − 1 (the day BEFORE the cohort starts)
//   Day 1            → start date
//   Day 2            → start + 1 … Day 5 → start + 4
const DAY_DEFS = [
  { n: 0, dayLabel: "Pre-work", slug: "day-0", title: "Environment & Explore" },
  { n: 1, dayLabel: "Day 1", slug: "day-1", title: "AI Fundamentals & Setup" },
  { n: 2, dayLabel: "Day 2", slug: "day-2", title: "Prompt Engineering" },
  { n: 3, dayLabel: "Day 3", slug: "day-3", title: "Building with APIs" },
  { n: 4, dayLabel: "Day 4", slug: "day-4", title: "Agents & Tools" },
  { n: 5, dayLabel: "Day 5", slug: "day-5", title: "Ship & Demo Day" },
];

// Add N days to an ISO date (UTC-safe, deterministic). Returns YYYY-MM-DD.
function addDaysISO(iso, days) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

// "May 31" style label from an ISO date.
function shortLabel(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d))
  );
}

export const cohort = {
  startDate: COHORT_START_DATE,
  monthLabel: new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(COHORT_START_DATE + "T00:00:00Z")
  ),
  weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  // Each day gets a computed unlockDate (the gate) + a display `date`.
  days: DAY_DEFS.map((def) => {
    const unlockDate = addDaysISO(COHORT_START_DATE, def.n - 1); // Day N opens N−1 days after Day 1
    return { ...def, unlockDate, date: shortLabel(unlockDate) };
  }),
};

// Today's date as YYYY-MM-DD in IST (Asia/Kolkata). en-CA formats as YYYY-MM-DD, directly
// string-comparable to `unlockDate` (ISO dates sort lexically).
export function istToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

// "past" (done) | "today" (just unlocked) | "future" (still locked) — computed from the date.
export function dayStatus(day, today) {
  if (!day || !day.unlockDate) return "future";
  today = today || istToday();
  if (day.unlockDate < today) return "past";
  if (day.unlockDate === today) return "today";
  return "future";
}

// All days with their computed status — server-side helper for the bootcamp hub.
export function daysWithStatus(today) {
  today = today || istToday();
  return cohort.days.map((d) => ({ ...d, status: dayStatus(d, today) }));
}

// Has the cohort begun? True from Day 0's unlock date (= start − 1) onward.
// The nav tabs (Bootcamp / Resources / Community) stay hidden until this is true.
export function bootcampStarted(today) {
  today = today || istToday();
  return today >= cohort.days[0].unlockDate;
}

// Registrations close on this date (default: the cohort start / Day 1). On/after it, the landing
// hero swaps the Cara intake form for the day-wise task + LIP submission panel. Override if you
// want applications to close earlier/later than Day 1.
export const REGISTRATION_CLOSE_DATE = COHORT_START_DATE;
export function registrationsClosed(today) {
  today = today || istToday();
  return today >= REGISTRATION_CLOSE_DATE;
}

export function getDay(slug) {
  return cohort.days.find((d) => d.slug === slug) || null;
}

export function adjacentDays(slug) {
  const i = cohort.days.findIndex((d) => d.slug === slug);
  return {
    prev: i > 0 ? cohort.days[i - 1] : null,
    next: i >= 0 && i < cohort.days.length - 1 ? cohort.days[i + 1] : null,
  };
}
