// Reusable task / challenge callout. Wraps the day's submission form in a highlighted card.
export default function TaskBlock({ title, description, children, id = "task" }) {
  return (
    <section id={id} className="relative overflow-hidden rounded-2xl border border-outline-variant bg-surface-container-lowest p-8 md:p-10 my-12 scroll-mt-28">
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-secondary-fixed/30 blur-3xl rounded-full pointer-events-none" />
      <div className="relative">
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-secondary/10 text-secondary font-label-sm text-label-sm uppercase tracking-wider">
          <span className="material-symbols-outlined text-[16px]">bolt</span>
          Today&apos;s Challenge
        </div>
        {title && <h2 className="font-headline-lg text-headline-lg text-primary mb-2">{title}</h2>}
        {description && <p className="text-body-md text-on-surface-variant mb-8 max-w-2xl">{description}</p>}
        {children}
      </div>
    </section>
  );
}
