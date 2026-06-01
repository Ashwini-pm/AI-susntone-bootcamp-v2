import { redirect } from "next/navigation";

// The calendar idea was scrapped — the "Bootcamp" hub replaces it.
// Keep this route alive as a redirect so old links don't 404.
export default function CalendarPage() {
  redirect("/bootcamp");
}
