"use client";

// Bootcamp hub tabs: Schedule (Day 0–5 rows + Interview Prep / Doubt Solving) and Project
// (Common + Capstone). LIST layout (ref: Stitch "Bootcamp Hub — Schedule & Projects").
// Day rows link to the existing /day/[slug] pages; statuses are date-driven (lib/schedule).
import Link from "next/link";
import { useState } from "react";

const META_COL = "flex flex-col justify-center min-w-[128px] shrink-0";
const ROW = "rounded-lg p-5 flex items-center justify-between gap-6 transition-shadow duration-fast ease-standard";

function DayRow({ d }) {
  const isToday = d.status === "today";
  const isPast = d.status === "past";
  const locked = d.status === "future";

  const surface = locked
    ? "bg-surface-container-high border border-outline-variant"
    : `bg-white shadow-sm hover:shadow-md ${isToday ? "ring-2 ring-secondary/40" : ""}`;

  return (
    <Link href={`/day/${d.slug}`} aria-disabled={locked} className={`group ${ROW} ${surface}`}>
      <div className="flex items-center gap-6 flex-1 min-w-0">
        <div className={META_COL}>
          <span
            className={`w-fit mb-2 px-3 py-1 rounded-chip font-label-sm text-label-sm bg-surface-container ${
              locked ? "text-on-surface-variant/70" : "text-on-surface-variant"
            }`}
          >
            Module {d.n}
          </span>
          {isPast ? (
            <span className="inline-flex items-center gap-2 font-label-sm text-label-sm text-secondary uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              Completed
            </span>
          ) : isToday ? (
            <span className="inline-flex items-center gap-2 font-label-sm text-label-sm text-secondary uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              Live now
            </span>
          ) : (
            <span className="font-label-sm text-label-sm text-on-surface-variant/70 uppercase tracking-wider">
              Unlocks {d.date}
            </span>
          )}
        </div>
        <div className="min-w-0">
          <h3
            className={`font-headline-md text-[20px] leading-tight mb-1 ${
              locked ? "text-on-surface-variant/80" : "text-on-surface"
            }`}
          >
            Day {d.n}
          </h3>
          <p className={`font-body-md text-body-md ${locked ? "text-on-surface-variant/70" : "text-on-surface-variant"}`}>
            {d.title}
          </p>
        </div>
      </div>
      {locked ? (
        <i className="fa-solid fa-lock text-on-surface-variant/60 text-[15px] shrink-0" aria-hidden="true" />
      ) : (
        <i
          className="fa-solid fa-arrow-right text-on-surface-variant group-hover:text-primary group-hover:translate-x-0.5 transition-all text-[16px] shrink-0"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

function BonusRow({ icon, pill, status, title, desc }) {
  return (
    <div className={`${ROW} bg-primary/[0.04]`}>
      <div className="flex items-center gap-6 flex-1 min-w-0">
        <span className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
          <i className={`fa-solid ${icon} text-[16px]`} aria-hidden="true" />
        </span>
        <div className={META_COL}>
          <span className="w-fit mb-2 bg-primary text-on-primary px-3 py-1 rounded-chip font-label-sm text-label-sm">
            {pill}
          </span>
          <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">{status}</span>
        </div>
        <div className="min-w-0">
          <h3 className="font-headline-md text-[20px] leading-tight mb-1 text-on-surface">{title}</h3>
          <p className="font-body-md text-body-md text-on-surface-variant">{desc}</p>
        </div>
      </div>
    </div>
  );
}

function ProjectRow({ pill, title, desc }) {
  return (
    <div className={`${ROW} bg-white shadow-sm`}>
      <div className="flex items-center gap-6 flex-1 min-w-0">
        <div className={META_COL}>
          <span className="w-fit bg-surface-container text-on-surface-variant px-3 py-1 rounded-chip font-label-sm text-label-sm">
            {pill}
          </span>
        </div>
        <div className="min-w-0">
          <h3 className="font-headline-md text-[20px] leading-tight mb-1 text-on-surface">{title}</h3>
          <p className="font-body-md text-body-md text-on-surface-variant">{desc}</p>
        </div>
      </div>
      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase shrink-0">Brief coming soon</span>
    </div>
  );
}

export default function BootcampTabs({ days = [] }) {
  const [tab, setTab] = useState("schedule");
  const tabBtn = (key, label) => (
    <button
      type="button"
      onClick={() => setTab(key)}
      className={`pb-4 font-headline-md text-[20px] border-b-2 transition-colors duration-fast ease-standard ${
        tab === key
          ? "text-primary border-primary"
          : "text-on-surface-variant border-transparent hover:text-primary"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div>
      <div className="flex gap-8 border-b border-outline-variant mb-10">
        {tabBtn("schedule", "Schedule")}
        {tabBtn("project", "Project")}
      </div>

      {tab === "schedule" ? (
        <div className="flex flex-col gap-3">
          {days.map((d) => (
            <DayRow key={d.slug} d={d} />
          ))}
          <BonusRow
            icon="fa-user-tie"
            pill="Bonus"
            status="Soon"
            title="Interview prep"
            desc="Cracking the AI engineer role — talk a recruiter through your projects, stack, and tradeoffs."
          />
          <BonusRow
            icon="fa-headset"
            pill="Support"
            status="Weekly"
            title="Doubt solving"
            desc="Post-bootcamp live Q&A sessions to help you finish your capstone and unblock."
          />
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <ProjectRow
            pill="Project 1"
            title="Common project"
            desc="A guided build — ship one real AI app end-to-end, from idea to a deployed URL, using the same tools every day."
          />
          <ProjectRow
            pill="Capstone"
            title="Capstone project"
            desc="Your own AI product. Kicked off during the bootcamp and finished in your own time, with doubt-solving sessions to help you ship it."
          />
        </div>
      )}
    </div>
  );
}
