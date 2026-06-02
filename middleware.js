import { NextResponse } from "next/server";
import { bootcampStarted } from "./lib/schedule";

// Seal the bootcamp routes until the cohort starts (Day 0 = start − 1) — even via direct URL.
// Before start, any request to a gated route is redirected to the landing page. After start,
// everything opens on its own date (the per-day lock still applies inside /day).
export function middleware(request) {
  if (bootcampStarted()) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = "/";
  url.search = "";
  return NextResponse.redirect(url);
}

// matcher only runs middleware on these routes. "/assets" is matched EXACTLY (the Resources
// page), so the public image files at /assets/<file> are NOT gated and keep loading.
export const config = {
  matcher: [
    "/assets",
    "/bootcamp",
    "/bootcamp/:path*",
    "/day/:path*",
    "/community",
    "/community/:path*",
    "/forum",
    "/forum/:path*",
    "/resource/:path*",
    "/calendar",
    "/calendar/:path*",
  ],
};
