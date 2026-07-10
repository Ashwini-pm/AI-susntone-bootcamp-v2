"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { bootcampStarted } from "@/lib/schedule";

const TABS = [
  // Bootcamp tab hidden (Ashwini, 2026-07-09) — day-wise schedule not in use for this cohort.
  // Restore by un-commenting.
  // { label: "Bootcamp", href: "/bootcamp" },
  { label: "Resources", href: "/assets" },
  // Forum hidden for the pilot — community happens in the WhatsApp/Discord group
  // (invite link goes out in the enrollment email). Restore by un-commenting.
  // { label: "Forum", href: "/forum" },
  { label: "Community", href: "/community" },
];

// Bootcamp tab owns the hub + the day pages (and the retired /calendar route).
function isActive(pathname, href) {
  if (href === "/bootcamp")
    return pathname.startsWith("/bootcamp") || pathname.startsWith("/day") || pathname.startsWith("/calendar");
  if (href === "/assets") return pathname.startsWith("/assets") || pathname.startsWith("/resource");
  return pathname.startsWith(href);
}

export default function Nav() {
  const pathname = usePathname() || "/";
  // Tabs stay hidden until the cohort starts (Day 0 = start − 1). Computed after mount so SSR and
  // hydration always agree (no mismatch); pre-start it simply stays hidden.
  const [started, setStarted] = useState(false);
  useEffect(() => setStarted(bootcampStarted()), []);
  // Brand segmented control: 8px container in bg-2; active = white chip + shadow-sm.
  const active =
    "px-5 py-1.5 rounded bg-white text-primary font-label-md text-label-md shadow-sm whitespace-nowrap";
  const inactive =
    "px-5 py-1.5 rounded text-on-surface-variant hover:text-primary transition-colors duration-fast ease-standard font-label-md text-label-md whitespace-nowrap";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white border-b border-outline-variant px-margin-mobile md:px-margin-desktop py-3">
      <div className="w-full flex justify-between items-center gap-2 md:gap-6">
        <div className="flex-1 flex justify-start">
          <Link href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Sunstone" className="h-8 w-auto" src="/assets/sunstone-logo.svg" />
          </Link>
        </div>
        <div className="flex-1 flex justify-center min-w-0">
          {started && (
            <div className="bg-surface-container border border-outline-variant rounded-lg px-1.5 py-1.5 flex gap-1 overflow-x-auto max-w-full">
              {TABS.map((t) => (
                <Link key={t.href} href={t.href} className={isActive(pathname, t.href) ? active : inactive}>
                  {t.label}
                </Link>
              ))}
            </div>
          )}
        </div>
        <div className="flex-1 flex justify-end items-center">
          <Link
            href="/#apply"
            className="bg-primary text-on-primary px-4 md:px-6 h-10 inline-flex items-center font-label-md text-label-md rounded hover:bg-navy-hover active:bg-navy-pressed transition-colors duration-fast ease-standard whitespace-nowrap"
          >
            Apply now
          </Link>
        </div>
      </div>
    </nav>
  );
}
