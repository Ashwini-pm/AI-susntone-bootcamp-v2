// /resource/[slug]: resource page in the async learning product's lesson UI
// (copied from its /program lesson view): module chip header, big title,
// summary, optional video embed on top, purple-themed markdown body
// (flashcard fences, copyable code blocks, in-body video embeds), optional
// quiz at the end, prev/next navigation. Sidebar keeps the Course Overview
// module accordion.
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Markdown from "@/components/Markdown";
import Quiz from "@/components/Quiz";
import CourseOverview from "@/components/CourseOverview";
import { getResourceDoc, listResources } from "@/lib/content";
import { modules, moduleForSlug } from "@/lib/resources";
import { toEmbedUrl } from "@/lib/video";

export function generateStaticParams() {
  return listResources().map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }) {
  const doc = getResourceDoc(params.slug);
  return { title: doc ? `${doc.meta.title} · Resources` : "Resource · Sunstone AI Bootcamp" };
}

// Flat lesson sequence across all modules (drives prev/next).
function lessonSequence() {
  return modules.flatMap((m) => m.lessons.map((l) => ({ ...l, moduleN: m.n, moduleName: m.name })));
}

export default function ResourcePage({ params }) {
  const doc = getResourceDoc(params.slug);
  if (!doc) notFound();
  const meta = doc.meta || {};

  const seq = lessonSequence();
  const idx = seq.findIndex((l) => l.slug === params.slug);
  const current = idx >= 0 ? seq[idx] : null;
  const prev = idx > 0 ? seq[idx - 1] : null;
  const next = idx >= 0 ? seq[idx + 1] : null;
  const mod = moduleForSlug(params.slug);

  const embedUrl = toEmbedUrl(meta.video);
  const quizQuestions = Array.isArray(meta.quiz) ? meta.quiz : [];

  return (
    <div className="bg-white text-gray-900 antialiased min-h-screen flex flex-col pt-20">
      <Nav />

      {/* Async product's shell grid: fluid content column + FIXED 360px sidebar,
          1280 container. Reading column caps at 760 inside, same as async.
          zoom 1.25 cancels the site-wide body zoom of 0.8 (0.8 x 1.25 = 1) so
          resource pages render at 100% like the async product. */}
      <main
        style={{ zoom: 1.25 }}
        className="flex-grow w-full max-w-[1280px] mx-auto px-margin-mobile md:px-12 py-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-10"
      >
        <div className="w-full max-w-[760px] space-y-10 order-1">
          {/* all resources */}
          <Link href="/assets" className="inline-flex items-center gap-1 text-sm font-semibold text-gray-400 hover:text-gray-700 transition-colors">
            <span className="material-symbols-outlined text-[18px]">arrow_back</span> All resources
          </Link>

          {/* lesson header */}
          <div>
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider">
              {mod && <span className="text-brand-purple">Module {mod.n}</span>}
              {mod && <span className="text-gray-300">·</span>}
              <span className="text-gray-400">{mod ? mod.name : meta.category || "Resource"}</span>
              {meta.readTime && (
                <>
                  <span className="text-gray-300">·</span>
                  <span className="text-gray-400">{meta.readTime}</span>
                </>
              )}
            </div>
            <h1 className="mt-4 text-[32px] sm:text-[40px] lg:text-[46px] font-extrabold tracking-[-0.02em] leading-[1.08] text-gray-900">
              {meta.title || (current && current.title)}
            </h1>
            {meta.summary && <p className="mt-4 text-lg sm:text-xl text-gray-500 leading-relaxed">{meta.summary}</p>}
          </div>

          {/* Video: embedded ONLY when the resource has one (video: in the
              frontmatter). No video, no player: content starts immediately. */}
          {embedUrl && (
            <div className="relative aspect-video bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src={embedUrl}
                title={meta.title || "Resource video"}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}

          {/* body: purple theme, Wix Madefor Text for reading comfort */}
          <article className="font-wix">
            <Markdown theme="purple">{doc.body}</Markdown>
          </article>

          {/* Quiz: only when the resource HAS one (quiz: in the frontmatter) */}
          {quizQuestions.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-1">Check your understanding</h2>
              <p className="text-gray-500 mb-6">A quick quiz on this resource.</p>
              <Quiz questions={quizQuestions} theme="purple" />
            </section>
          )}

          {/* prev / next within the resources */}
          <div className="pt-6 border-t border-gray-100 flex items-center justify-between gap-4">
            {prev ? (
              <Link href={`/resource/${prev.slug}`} className="group max-w-[45%]">
                <div className="text-xs text-gray-400">← Previous</div>
                <div className="font-semibold text-gray-900 group-hover:text-brand-purple truncate transition-colors">
                  {prev.title}
                </div>
              </Link>
            ) : (
              <Link href="/assets" className="group">
                <div className="text-xs text-gray-400">← Back</div>
                <div className="font-semibold text-gray-900 group-hover:text-brand-purple transition-colors">
                  All resources
                </div>
              </Link>
            )}
            {next ? (
              <Link href={`/resource/${next.slug}`} className="group text-right max-w-[45%]">
                <div className="text-xs text-gray-400">Next →</div>
                <div className="font-semibold text-gray-900 group-hover:text-brand-purple truncate transition-colors">
                  {next.title}
                </div>
              </Link>
            ) : (
              <Link href="/assets" className="group text-right">
                <div className="text-xs text-gray-400">Done →</div>
                <div className="font-semibold text-gray-900 group-hover:text-brand-purple transition-colors">
                  Back to resources
                </div>
              </Link>
            )}
          </div>
        </div>

        {/* Right sidebar: course overview accordion, sticky as one unit (async shell) */}
        <aside className="order-2 lg:self-start lg:sticky lg:top-24 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto space-y-8 lg:pr-1 lg:pb-2">
          <CourseOverview currentSlug={params.slug} />
        </aside>
      </main>

      <Footer />
    </div>
  );
}
