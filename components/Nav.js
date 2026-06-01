"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { label: "Bootcamp", href: "/bootcamp" },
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
  // Brand segmented control: 8px container in bg-2; active = white chip + shadow-sm.
  const active =
    "px-5 py-1.5 rounded bg-white text-primary font-label-md text-label-md shadow-sm whitespace-nowrap";
  const inactive =
    "px-5 py-1.5 rounded text-on-surface-variant hover:text-primary transition-colors duration-fast ease-standard font-label-md text-label-md whitespace-nowrap";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white border-b border-outline-variant px-margin-desktop py-3">
      <div className="w-full flex justify-between items-center gap-6">
        <div className="flex-1 flex justify-start">
          <Link href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Sunstone" className="h-8 w-auto" src="/assets/sunstone-logo.svg" />
          </Link>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="bg-surface-container border border-outline-variant rounded-lg px-1.5 py-1.5 flex gap-1">
            {TABS.map((t) => (
              <Link key={t.href} href={t.href} className={isActive(pathname, t.href) ? active : inactive}>
                {t.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex-1 flex justify-end items-center gap-4">
          <div className="relative w-full max-w-xs">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="fa-solid fa-magnifying-glass text-on-surface-variant text-[14px]" aria-hidden="true" />
            </div>
            <input
              type="text"
              className="block w-full pl-9 pr-3 h-10 bg-white border border-outline rounded text-label-md font-label-md placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary transition-colors duration-fast ease-standard"
              placeholder="Search"
            />
          </div>
          <Link
            href="/#apply"
            className="bg-primary text-on-primary px-6 h-10 inline-flex items-center font-label-md text-label-md rounded hover:bg-navy-hover active:bg-navy-pressed transition-colors duration-fast ease-standard whitespace-nowrap"
          >
            Apply now
          </Link>
        </div>
      </div>
    </nav>
  );
}
