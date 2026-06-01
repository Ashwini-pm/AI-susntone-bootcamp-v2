import SidebarCard from "./SidebarCard";

// Renders an "In This Article" TOC from a [{id,label}] list (built from the markdown headings).
export default function TableOfContents({ items, title = "In This Article" }) {
  if (!items || !items.length) return null;
  return (
    <SidebarCard title={title}>
      <ul className="space-y-1">
        {items.map((it) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              className="block border-l-2 border-transparent hover:border-primary hover:text-primary pl-3 py-1 text-body-md text-on-surface-variant transition-colors"
            >
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </SidebarCard>
  );
}
