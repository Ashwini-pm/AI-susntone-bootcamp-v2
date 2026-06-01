import Link from "next/link";
import Nav from "@/components/Nav";
import EnrollCTA from "@/components/EnrollCTA";
import Footer from "@/components/Footer";
import Markdown from "@/components/Markdown";
import LIPSubmissionForm from "@/components/LIPSubmissionForm";
import DayNav from "@/components/DayNav";
import { cohort, getDay, adjacentDays, dayStatus } from "@/lib/schedule";
import { getDayDoc } from "@/lib/content";

// Date-gated: re-evaluate the unlock status via ISR (~10-min granularity) so each day opens on
// its date with NO redeploy. The gate is computed from IST "now" in lib/schedule.
export const revalidate = 600;

export function generateStaticParams() {
  return cohort.days.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }) {
  const day = getDay(params.slug);
  return { title: day ? `${day.dayLabel}: ${day.title} · Sunstone AI Bootcamp` : "Day · Sunstone AI Bootcamp" };
}

function LockedDay({ day }) {
  return (
    <div className="bg-surface text-on-surface min-h-screen">
      <Nav />
      <main className="pt-28 pb-20 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="max-w-xl mx-auto text-center py-24">
          <span className="material-symbols-outlined text-6xl text-outline-variant mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>
            lock
          </span>
          <p className="font-label-sm uppercase tracking-widest text-on-surface-variant mb-2">{day?.dayLabel}</p>
          <h1 className="font-display-lg-mobile text-display-lg-mobile text-primary mb-4">
            Unlocks {day?.unlock || day?.date}
          </h1>
          <p className="text-body-lg text-on-surface-variant mb-8">
            This day opens on schedule. Complete today&apos;s challenge and it&apos;ll be here when the cohort moves forward.
          </p>
          <Link href="/bootcamp" className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-full font-label-md">
            <span className="material-symbols-outlined">grid_view</span> Back to bootcamp
          </Link>
        </div>
      </main>
    </div>
  );
}

export default function DayPage({ params }) {
  const day = getDay(params.slug);
  const doc = getDayDoc(params.slug);
  const status = day ? dayStatus(day) : "future";

  // Locked until the day unlocks (by date), or if there's no content authored yet.
  if (!doc || status === "future") {
    return <LockedDay day={day} />;
  }

  const meta = doc.meta || {};
  const adj = adjacentDays(params.slug);
  const prev = adj.prev ? { ...adj.prev, status: dayStatus(adj.prev) } : null;
  const next = adj.next ? { ...adj.next, status: dayStatus(adj.next) } : null;
  const toc = doc.toc || [];
  const formVariant = meta.formVariant || "daily";

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .text-glow:focus-within {
              box-shadow: 0 0 0 2px #0058be;
              border-color: #0058be;
            }
          `,
        }}
      />
      <Nav />
      {/* Main Content Area */}
      <main className="flex-grow pt-28 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full flex flex-col lg:flex-row gap-12">
        {/* Left Sidebar (Sticky) */}
        <aside className="w-full lg:w-72 flex-shrink-0 order-2 lg:order-1 space-y-8 lg:sticky lg:top-[120px] self-start">
          {/* Submit task CTA — jumps to the submission form below */}
          {formVariant !== "none" && (
            <a
              href="#task"
              className="flex items-center justify-center gap-2 w-full bg-primary text-on-primary px-6 py-3 rounded-lg font-label-md text-label-md hover:bg-navy-hover active:bg-navy-pressed transition-colors duration-fast ease-standard shadow-sm"
            >
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                upload
              </span>
              Submit Day {day?.n ?? ""} task
            </a>
          )}
          {/* In This Article */}
          {toc.length > 0 && (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
              <h3 className="font-headline-md text-[18px] font-semibold text-primary mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 0" }}>list_alt</span>
                In This Article
              </h3>
              <nav className="flex flex-col space-y-3">
                {toc.map((it) => (
                  <a
                    key={it.id}
                    className="font-body-md text-[14px] text-on-surface-variant hover:text-primary transition-colors border-l-2 border-transparent hover:border-primary pl-3"
                    href={`#${it.id}`}
                  >
                    {it.label}
                  </a>
                ))}
              </nav>
            </div>
          )}
          {/* Today's Focus */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary-fixed-dim/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
            <h3 className="font-headline-md text-[18px] font-semibold text-primary mb-4 flex items-center gap-2 relative z-10">
              <span className="material-symbols-outlined text-[20px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>target</span>
              Today&apos;s Focus
            </h3>
            <ul className="space-y-4 relative z-10">
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 border-secondary flex items-center justify-center">
                  <span className="w-2.5 h-2.5 bg-secondary rounded-full"></span>
                </div>
                <span className="font-body-md text-[14px] text-on-background">Read {day?.dayLabel} content</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 border-outline-variant flex items-center justify-center"></div>
                <span className="font-body-md text-[14px] text-on-surface-variant">Complete technical task</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 border-outline-variant flex items-center justify-center"></div>
                <span className="font-body-md text-[14px] text-on-surface-variant">Post to LinkedIn</span>
              </li>
            </ul>
          </div>
          {/* LIP Challenge */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm space-y-4">
            <div className="space-y-2">
              <p className="font-label-sm text-primary uppercase tracking-wider">LIP Challenge</p>
              <p className="text-sm font-body-md text-on-surface-variant">
                Post your {day?.dayLabel} reflections on LinkedIn and share the link below.
              </p>
            </div>
            <div className="flex items-center gap-4 pt-2">
              <span className="font-bold text-lg cursor-pointer hover:text-primary transition-colors">in</span>
              <span className="material-symbols-outlined text-[20px] cursor-pointer hover:text-primary transition-colors" style={{ fontVariationSettings: "'FILL' 0" }}>photo_camera</span>
              <span className="font-bold text-lg cursor-pointer hover:text-primary transition-colors italic">X</span>
            </div>
          </div>
          {/* Refer & Earn */}
          <div className="bg-surface-container-low border border-outline-variant rounded-xl p-6 shadow-sm">
            <h3 className="font-headline-md text-[16px] font-semibold text-primary mb-2">Refer &amp; Earn</h3>
            <p className="font-body-md text-[13px] text-on-surface-variant mb-4">Invite colleagues to the bootcamp and earn exclusive technical resources.</p>
            <div className="flex gap-3">
              <button className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-primary hover:bg-surface-container-highest transition-colors">
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 0" }}>share</span>
              </button>
              <button className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-primary hover:bg-surface-container-highest transition-colors">
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 0" }}>mail</span>
              </button>
            </div>
          </div>
        </aside>
        {/* Main Content Column */}
        <article className="flex-1 order-1 lg:order-2 max-w-3xl">
          <header className="mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-highest rounded-full mb-4">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">{meta.module || day?.dayLabel}</span>
            </div>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6">
              {meta.title || day?.title}
            </h1>
            {/* Action Bar (Podcast & Summarize) */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-outline-variant mb-8 bg-surface-bright/50 rounded-lg px-4">
              <div className="flex items-center gap-4">
                <button className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center hover:scale-105 transition-transform shadow-sm">
                  <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                </button>
                <div>
                  <p className="font-label-md text-label-md text-primary">Listen to Audio Overview</p>
                  <p className="font-body-md text-[13px] text-on-surface-variant">
                    {meta.date ? meta.date : `${meta.audioMins || 12} mins read by Sunstone AI`}
                  </p>
                </div>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-outline-variant rounded-full font-label-md text-label-md text-primary hover:bg-surface-container-highest transition-colors bg-surface-container-lowest">
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 0" }}>auto_awesome</span>
                Summarise with AI
              </button>
            </div>
            {/* Hero Image */}
            <div className="w-full h-64 md:h-96 bg-surface-container-highest rounded-xl mb-10 overflow-hidden relative border border-outline-variant shadow-sm group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={meta.title || day?.title || "Day overview"}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src={meta.heroImage || "https://lh3.googleusercontent.com/aida-public/AB6AXuCV6rZHiz_kEgb0ZUCk3ohIvwu4WLI0tPnVoOjUv22hNKj4d__-kOX_VuQ08bhSVv25WJZPJlGCzlV-uPJCYK6Yp4xiESSkR5gOs5ARuaQPdWOy8V6wuM3viIIhi97r2rCmUr_-Z7jCjgl2oEfC8x7Mx1xs7UjRJ6xMJoybqgMS3gWgAGKb-GwV7S6Ej6g962VRBxaBkRrg7ElX4BDVpwMJm0ODDfBvsljhGeXccKwClceEVan2PTajbefHR8aMxF9wdZH4x_KhTNQ"}
              />
            </div>
          </header>
          {/* Article body (Markdown-driven) */}
          <div className="prose prose-slate max-w-none text-on-background font-body-lg text-body-lg mb-16">
            <Markdown>{doc.body}</Markdown>
          </div>

          {/* Submission Form Section */}
          {formVariant !== "none" && (
            <section className="mt-16 pt-12 border-t border-outline-variant" id="task">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 md:p-10 shadow-sm relative overflow-hidden">
                {/* Subtle background element */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-secondary-fixed/30 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
                <div className="relative z-10">
                  <h2 className="font-headline-lg text-headline-lg text-primary mb-2">
                    {meta.taskTitle || `${day?.dayLabel}: Task & LIP Submission`}
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-8 max-w-xl">
                    {meta.taskDescription ||
                      "Submit your technical environment setup proof and your LinkedIn Post (LIP) reflecting on today's learning to unlock the next day's content."}
                  </p>
                  <LIPSubmissionForm
                    daySlug={params.slug}
                    variant={formVariant}
                    nextLabel={next ? next.dayLabel : "the next day"}
                  />
                </div>
              </div>
            </section>
          )}

          <DayNav prev={prev} next={next} />
        </article>
      </main>
      <EnrollCTA />
      <Footer />
    </div>
  );
}
