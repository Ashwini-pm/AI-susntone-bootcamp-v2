// Reusable markdown renderer. Two themes:
//   default (navy): Stitch article design on brand tokens, used by day pages.
//   "purple": the async learning product's lesson design language, used by
//   resource pages (video embeds, flashcard fences, copyable code blocks).
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import FlipCards from "./FlipCards";
import CodeBlock from "./CodeBlock";
import { parseFlashcards } from "@/lib/flashcards";
import { toEmbedUrl } from "@/lib/video";

// A paragraph that is ONLY a YouTube link (URL on its own line in the content)
// renders as an embedded player instead of a bare link. Mid-sentence links stay links.
function soloVideoUrl(children) {
  const arr = Array.isArray(children) ? children : [children];
  if (arr.length !== 1) return null;
  const c = arr[0];
  let href = null;
  if (typeof c === "string") href = c.trim();
  else if (c?.props?.href) {
    const inner = c.props.children;
    const txt = Array.isArray(inner) ? inner.join("") : inner;
    if (typeof txt === "string" && txt.trim() === c.props.href) href = c.props.href;
  }
  if (!href) return null;
  if (href.startsWith("VIDEO_URL:")) href = href.slice(10);
  if (!/^https?:\/\/\S+$/.test(href)) return null;
  const embed = toEmbedUrl(href);
  return /youtube\.com\/embed\//.test(embed || "") ? embed : null;
}

// A paragraph that is ONLY a link whose text ends with an arrow renders as a
// CTA button (authored as a standalone link line).
function soloCtaLink(children) {
  const arr = Array.isArray(children) ? children : [children];
  if (arr.length !== 1) return null;
  const c = arr[0];
  if (!c?.props?.href) return null;
  const inner = c.props.children;
  const text = (Array.isArray(inner) ? inner.join("") : inner) || "";
  if (typeof text !== "string" || !text.trim().endsWith("→")) return null;
  return { href: c.props.href, text: text.trim() };
}

const CtaButton = ({ href, text }) => (
  <a
    href={href}
    className="inline-flex items-center gap-2 bg-brand-purple text-white font-bold text-[17px] px-8 py-4 rounded-xl hover:opacity-90 transition-opacity my-2 no-underline"
  >
    {text}
  </a>
);

const VideoEmbed = ({ src }) => (
  <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg my-8">
    <iframe
      src={src}
      title="Lesson video"
      className="absolute inset-0 w-full h-full"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  </div>
);

// Every fenced block goes through here:
//   ```flashcards       -> swipeable one-at-a-time deck
//   ```flashcards-grid  -> all cards in a row, each flips in place
//   anything else       -> CodeBlock with a copy button
const pre = ({ children }) => {
  const child = Array.isArray(children) ? children[0] : children;
  const text = String(child?.props?.children ?? "").replace(/\n$/, "");
  const lang = child?.props?.className || "";
  if (/language-flashcards-grid/.test(lang)) {
    return <FlipCards cards={parseFlashcards(text)} layout="grid" />;
  }
  if (/language-flashcards/.test(lang)) {
    return <FlipCards cards={parseFlashcards(text)} />;
  }
  return <CodeBlock code={text} />;
};

const components = {
  pre,
  h2: (props) => (
    <h2
      className="font-headline-lg text-headline-lg text-primary mt-12 mb-4 pb-3 border-b border-outline-variant/40 scroll-mt-28"
      {...props}
    />
  ),
  h3: (props) => <h3 className="font-headline-md text-headline-md text-primary mt-8 mb-3 scroll-mt-28" {...props} />,
  p: ({ children, ...props }) => {
    const video = soloVideoUrl(children);
    if (video) return <VideoEmbed src={video} />;
    return <p className="font-body-md text-body-md text-on-surface mb-6 leading-relaxed" {...props}>{children}</p>;
  },
  a: (props) => <a className="text-secondary underline underline-offset-2 hover:opacity-80" {...props} />,
  ul: (props) => <ul className="list-disc pl-6 mb-6 space-y-2 text-body-md text-on-surface" {...props} />,
  ol: (props) => <ol className="list-decimal pl-6 mb-6 space-y-2 text-body-md text-on-surface" {...props} />,
  li: (props) => <li className="leading-relaxed" {...props} />,
  strong: (props) => <strong className="font-semibold text-primary" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="bg-surface-container-low border-l-4 border-secondary p-6 rounded-r-xl my-8 italic text-on-surface-variant"
      {...props}
    />
  ),
  // fenced blocks never reach this (pre intercepts), inline code only
  code: (props) => <code className="bg-surface-container px-1.5 py-0.5 rounded text-[0.9em] font-mono text-primary" {...props} />,
  table: (props) => (
    <div className="overflow-x-auto my-8">
      <table className="w-full border border-outline-variant/40 rounded-lg overflow-hidden text-body-md" {...props} />
    </div>
  ),
  th: (props) => <th className="bg-surface-container text-left px-4 py-3 font-semibold text-primary" {...props} />,
  td: (props) => <td className="px-4 py-3 border-t border-outline-variant/30" {...props} />,
  hr: () => <hr className="my-10 border-outline-variant/40" />,
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  img: (props) => <img className="rounded-lg my-8 w-full" {...props} />,
};

export default function Markdown({ children, theme = "navy" }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeSlug]}
      components={theme === "purple" ? purpleComponents : components}
    >
      {children}
    </ReactMarkdown>
  );
}

// Purple theme, copied from the async product's lesson pages: hierarchy from
// scale and whitespace only, ~70ch measure, body 18px/1.7.
const purpleComponents = {
  pre,
  h2: (props) => (
    <h2 className="text-[30px] font-bold tracking-tight leading-snug text-gray-900 mt-12 pt-10 border-t border-gray-200 mb-4 scroll-mt-28" {...props} />
  ),
  h3: (props) => <h3 className="text-[22px] font-semibold text-gray-900 mt-10 mb-3 scroll-mt-28" {...props} />,
  p: ({ children, ...props }) => {
    const video = soloVideoUrl(children);
    if (video) return <VideoEmbed src={video} />;
    const cta = soloCtaLink(children);
    if (cta) return <p className="mb-5"><CtaButton {...cta} /></p>;
    return <p className="text-gray-800 text-[18px] mb-5 leading-[1.7]" {...props}>{children}</p>;
  },
  a: (props) => <a className="text-brand-purple font-medium underline underline-offset-2 hover:opacity-80" {...props} />,
  ul: (props) => <ul className="list-disc pl-6 mb-5 space-y-1 text-[18px] leading-[1.7] text-gray-800" {...props} />,
  ol: (props) => <ol className="list-decimal pl-6 mb-5 space-y-1 text-[18px] leading-[1.7] text-gray-800" {...props} />,
  // blank lines between bullets make each li wrap a <p> that carries paragraph
  // margin; kill it so bullets sit tight
  li: (props) => <li className="leading-[1.7] [&>p]:mb-0" {...props} />,
  strong: (props) => <strong className="font-semibold text-gray-900" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="bg-brand-purple/[0.03] border-l-4 border-brand-purple p-6 rounded-r-xl my-8 italic text-gray-600"
      {...props}
    />
  ),
  // fenced blocks never reach this (pre intercepts), inline code only
  code: (props) => <code className="bg-gray-100 px-1.5 py-0.5 rounded text-[0.92em] font-mono font-medium text-gray-900" {...props} />,
  table: (props) => (
    <div className="overflow-x-auto my-8">
      <table className="w-full border border-gray-200 rounded-lg overflow-hidden text-base" {...props} />
    </div>
  ),
  th: (props) => <th className="bg-gray-50 text-left px-4 py-3 font-semibold text-gray-900" {...props} />,
  td: (props) => <td className="px-4 py-3 border-t border-gray-100 text-gray-800" {...props} />,
  hr: () => <hr className="my-12 border-gray-200" />,
  // images: air + frame, centered, never upscaled past natural size
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  img: (props) => <img className="rounded-xl border border-gray-200 shadow-sm my-10 max-w-full h-auto mx-auto block" {...props} />,
};
