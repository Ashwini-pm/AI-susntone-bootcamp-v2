// Reusable markdown renderer. Styling matches the Stitch article design (headings, prose,
// callouts, tables). Used by both the day template and the resource template.
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";

const components = {
  h2: (props) => (
    <h2
      className="font-headline-lg text-headline-lg text-primary mt-12 mb-4 pb-3 border-b border-outline-variant/40 scroll-mt-28"
      {...props}
    />
  ),
  h3: (props) => <h3 className="font-headline-md text-headline-md text-primary mt-8 mb-3 scroll-mt-28" {...props} />,
  p: (props) => <p className="font-body-md text-body-md text-on-surface mb-6 leading-relaxed" {...props} />,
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
  // react-markdown v9 dropped `inline`; fenced blocks carry a `language-*` class, inline code doesn't.
  code: ({ className, ...props }) =>
    /language-/.test(className || "") ? (
      <code className={`block bg-inverse-surface text-inverse-on-surface p-4 rounded-xl overflow-x-auto text-sm font-mono my-6 ${className}`} {...props} />
    ) : (
      <code className="bg-surface-container px-1.5 py-0.5 rounded text-[0.9em] font-mono text-primary" {...props} />
    ),
  table: (props) => (
    <div className="overflow-x-auto my-8">
      <table className="w-full border border-outline-variant/40 rounded-xl overflow-hidden text-body-md" {...props} />
    </div>
  ),
  th: (props) => <th className="bg-surface-container text-left px-4 py-3 font-semibold text-primary" {...props} />,
  td: (props) => <td className="px-4 py-3 border-t border-outline-variant/30" {...props} />,
  hr: () => <hr className="my-10 border-outline-variant/40" />,
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  img: (props) => <img className="rounded-xl my-8 w-full" {...props} />,
};

export default function Markdown({ children }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]} components={components}>
      {children}
    </ReactMarkdown>
  );
}
