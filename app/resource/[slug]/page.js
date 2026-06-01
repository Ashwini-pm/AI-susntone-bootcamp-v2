import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import EnrollCTA from "@/components/EnrollCTA";
import Footer from "@/components/Footer";
import Markdown from "@/components/Markdown";
import { getResourceDoc, listResources } from "@/lib/content";
import CourseOverview from "@/components/CourseOverview";

export function generateStaticParams() {
  return listResources().map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }) {
  const doc = getResourceDoc(params.slug);
  return { title: doc ? `${doc.meta.title} · Resources` : "Resource · Sunstone AI Bootcamp" };
}

const PAGE_CSS = `
.resource-page .glass-panel {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(198, 198, 205, 0.3);
}
.resource-page .ambient-shadow {
  box-shadow: 0 8px 32px rgba(25, 28, 30, 0.05);
}
.resource-page .text-gradient {
  background: linear-gradient(135deg, #000000 0%, #45464d 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
`;

export default function ResourcePage({ params }) {
  const doc = getResourceDoc(params.slug);
  if (!doc) notFound();
  const meta = doc.meta || {};
  const toc = doc.toc || [];

  return (
    <div className="resource-page bg-surface text-on-surface antialiased selection:bg-secondary/20 selection:text-secondary min-h-screen flex flex-col font-body-md text-body-md pt-20">
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      <Nav />

      <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 flex flex-col lg:flex-row gap-gutter">
        {/* Left Sidebar */}
        <aside className="w-full lg:w-[320px] flex-shrink-0 flex flex-col gap-8 order-2 lg:order-1 mt-12 lg:mt-0 lg:sticky lg:top-28 lg:self-start">
          {/* In This Article */}
          <div className="glass-panel rounded-xl p-6 ambient-shadow">
            <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-4">In This Article</h3>
            <nav className="flex flex-col space-y-3 border-l border-outline-variant/30 pl-4">
              {toc.map((it, i) =>
                i === 0 ? (
                  <a
                    key={it.id}
                    className="font-label-md text-label-md text-secondary hover:text-secondary-container transition-colors relative before:content-[''] before:absolute before:-left-[17px] before:top-2 before:w-[2px] before:h-[12px] before:bg-secondary"
                    href={`#${it.id}`}
                  >
                    {it.label}
                  </a>
                ) : (
                  <a
                    key={it.id}
                    className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
                    href={`#${it.id}`}
                  >
                    {it.label}
                  </a>
                )
              )}
            </nav>
          </div>

          <CourseOverview currentSlug={params.slug} />

          {/* Key Takeaways */}
          <div className="glass-panel rounded-xl p-6 ambient-shadow">
            <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">task_alt</span> Key Takeaways
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 w-4 h-4 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
                </div>
                <span className="font-body-md text-body-md text-on-surface-variant text-sm">Full-stack capabilities now outrank isolated ML expertise.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-4 h-4 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
                </div>
                <span className="font-body-md text-body-md text-on-surface-variant text-sm">Productionizing LLMs is the #1 requested skill.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-4 h-4 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
                </div>
                <span className="font-body-md text-body-md text-on-surface-variant text-sm">Portfolios without deployed, interactive apps are routinely discarded.</span>
              </li>
            </ul>
          </div>

          {/* Recommended Reading */}
          <div className="glass-panel rounded-xl p-6 ambient-shadow">
            <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">library_books</span> Recommended Reading
            </h3>
            <div className="space-y-4">
              <a className="block group" href="#">
                <h4 className="font-label-md text-label-md text-primary group-hover:text-secondary transition-colors mb-1">Resume Optimization for AI Roles</h4>
                <p className="font-body-md text-body-md text-on-surface-variant text-xs">5 min read • Formatting for ATS parsing</p>
              </a>
              <div className="h-px w-full bg-outline-variant/30"></div>
              <a className="block group" href="#">
                <h4 className="font-label-md text-label-md text-primary group-hover:text-secondary transition-colors mb-1">System Design Interview Prep</h4>
                <p className="font-body-md text-body-md text-on-surface-variant text-xs">12 min read • Architecting at scale</p>
              </a>
            </div>
          </div>

          {/* Refer & Earn */}
          <div className="bg-surface-container-low border border-outline-variant/30 rounded-xl p-6 relative overflow-hidden group hover:border-secondary/30 transition-colors cursor-pointer">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-secondary/5 rounded-full blur-xl group-hover:bg-secondary/10 transition-colors"></div>
            <h3 className="font-headline-md text-headline-md text-primary mb-2">Refer &amp; Earn</h3>
            <p className="font-body-md text-body-md text-on-surface-variant text-sm mb-4">Know someone preparing for AI roles? Invite them to the bootcamp.</p>
            <div className="flex items-center gap-2 text-secondary font-label-md text-label-md">
              <span className="">Get invite link</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </div>
          </div>
        </aside>

        {/* Main Content Canvas */}
        <article className="flex-grow w-full max-w-[800px] order-1 lg:order-2">
          {/* All resources */}
          <Link href="/assets" className="inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors mb-6">
            <span className="material-symbols-outlined text-[18px]">arrow_back</span> All resources
          </Link>

          {/* Hero Header */}
          <header className="mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container border border-outline-variant/30 rounded-full mb-6">
              <span className="material-symbols-outlined text-[14px] text-on-surface-variant">monitoring</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">{meta.category || "Industry Report"}</span>
            </div>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary text-gradient mb-4">{meta.title}</h1>
            {meta.summary && (
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 leading-relaxed">{meta.summary}</p>
            )}
            {/* Audio Overview Widget */}
            <div className="bg-surface-bright border border-outline-variant/50 rounded-xl p-4 flex items-center justify-between ambient-shadow">
              <div className="flex items-center gap-4">
                <button className="w-12 h-12 rounded-full bg-secondary text-on-secondary flex items-center justify-center hover:bg-secondary-container transition-colors shadow-sm">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                </button>
                <div>
                  <h4 className="font-label-md text-label-md text-primary">Listen to Audio Overview</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant text-sm">Narrated by ElevenLabs{meta.readTime ? ` • ${meta.readTime}` : " • 4 min"}</p>
                </div>
              </div>
              <div className="hidden sm:flex items-end gap-1 h-6 px-4">
                <div className="w-1 h-3 bg-secondary/40 rounded-full"></div>
                <div className="w-1 h-5 bg-secondary/60 rounded-full"></div>
                <div className="w-1 h-4 bg-secondary/50 rounded-full"></div>
                <div className="w-1 h-6 bg-secondary/80 rounded-full"></div>
                <div className="w-1 h-3 bg-secondary/40 rounded-full"></div>
                <div className="w-1 h-2 bg-secondary/30 rounded-full"></div>
                <div className="w-1 h-4 bg-secondary/50 rounded-full"></div>
              </div>
            </div>
          </header>

          {/* Hero Image */}
          {meta.image && (
            <figure className="w-full h-[300px] md:h-[400px] rounded-2xl overflow-hidden mb-12 border border-outline-variant/30 relative">
              <div className="absolute inset-0 bg-surface-container-low animate-pulse"></div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={meta.title || ""} className="w-full h-full object-cover relative z-10" src={meta.image} />
            </figure>
          )}

          {/* Article Body (dynamic) */}
          <div className="prose prose-slate max-w-none">
            <Markdown>{doc.body}</Markdown>
          </div>

          {/* End of Article Marker */}
          <div className="mt-16 flex items-center justify-center gap-4">
            <div className="w-12 h-px bg-outline-variant/40"></div>
            <div className="w-2 h-2 rounded-full bg-secondary/30"></div>
            <div className="w-12 h-px bg-outline-variant/40"></div>
          </div>
        </article>
      </main>
      <EnrollCTA />
      <Footer />

      {/* Footer */}
    </div>
  );
}
