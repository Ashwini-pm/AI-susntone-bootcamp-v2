import Link from "next/link";

// Prev / Next day navigation. Respects the schedule: a "next" into a locked day still links,
// and that day's page renders the "unlocks on [date]" state.
export default function DayNav({ prev, next }) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-outline-variant/40 pt-8 mt-12">
      {prev ? (
        <Link
          href={`/day/${prev.slug}`}
          className="group flex items-center gap-3 text-left hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          <span>
            <span className="block text-label-sm uppercase tracking-wider text-on-surface-variant">Previous</span>
            <span className="block font-medium">{prev.dayLabel} · {prev.title}</span>
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          href={`/day/${next.slug}`}
          className="group flex items-center gap-3 text-right hover:text-primary transition-colors ml-auto"
        >
          <span>
            <span className="block text-label-sm uppercase tracking-wider text-on-surface-variant">Next</span>
            <span className="block font-medium">
              {next.dayLabel} · {next.status === "future" ? `Unlocks ${next.unlock || next.date}` : next.title}
            </span>
          </span>
          <span className="material-symbols-outlined">{next.status === "future" ? "lock" : "arrow_forward"}</span>
        </Link>
      ) : (
        <span />
      )}
    </div>
  );
}
