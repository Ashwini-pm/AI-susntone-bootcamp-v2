import Link from "next/link";
import Nav from "@/components/Nav";
import EnrollCTA from "@/components/EnrollCTA";
import Footer from "@/components/Footer";
import BootcampTabs from "@/components/BootcampTabs";
import { daysWithStatus } from "@/lib/schedule";

export const metadata = {
  title: "Bootcamp · Sunstone AI Bootcamp",
  description: "Your daily curriculum, schedule, and project briefs in one place.",
};

// Date-gated: re-evaluate the day statuses via ISR (~10 min) so tiles flip on their date.
export const revalidate = 600;

export default function BootcampPage() {
  // Statuses computed from the current IST date. The "current" day drives the header CTA.
  const days = daysWithStatus();
  const today = days.find((d) => d.status === "today") || days[0];
  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col">
      <Nav />
      <main className="flex-grow pt-28 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        <div className="mb-12 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-4">
              Your AI builder journey
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              Everything you need to go from fundamentals to a production-ready AI product — your daily curriculum,
              schedule, and project briefs in one place.
            </p>
          </div>
          <Link
            href={`/day/${today.slug}#task`}
            className="shrink-0 inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-lg font-label-md text-label-md hover:bg-navy-hover active:bg-navy-pressed transition-colors duration-fast ease-standard"
          >
            <i className="fa-solid fa-arrow-up-from-bracket text-[15px]" aria-hidden="true" />
            Submit Day {today.n} task
          </Link>
        </div>
        <BootcampTabs days={days} />
      </main>
      <EnrollCTA />
      <Footer />
    </div>
  );
}
