// Shared site footer — identical on every page.
const COLUMNS = [
  {
    heading: "Program",
    links: [
      { label: "Curriculum", href: "/bootcamp" },
      { label: "Mentorship", href: "/community" },
      { label: "Placements", href: "#" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About us", href: "#" },
      { label: "Contact", href: "#" },
      { label: "LinkedIn", href: "#" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-outline-variant py-24 px-margin-desktop">
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-start gap-gutter">
        <div className="space-y-4">
          <div className="font-headline-md text-headline-md text-on-surface">Sunstone AI</div>
          <p className="text-on-surface-variant max-w-xs font-body-md text-body-md">
            The elite accelerator for AI developers and engineers. Build real products, land top jobs.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
          {COLUMNS.map((col) => (
            <div key={col.heading} className="space-y-4">
              <h4 className="font-label-md text-label-md text-on-surface">{col.heading}</h4>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      className="text-on-surface-variant hover:text-primary transition-colors duration-fast ease-standard font-body-md text-body-md"
                      href={l.href}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="max-w-container-max mx-auto mt-16 pt-8 border-t border-outline-variant flex justify-between items-center">
        <p className="text-on-surface-variant font-label-sm text-label-sm">© 2026 Sunstone AI. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="#" aria-label="Website" className="text-on-surface-variant hover:text-primary transition-colors duration-fast ease-standard">
            <i className="fa-solid fa-globe text-[16px]" aria-hidden="true" />
          </a>
          <a href="#" aria-label="Community" className="text-on-surface-variant hover:text-primary transition-colors duration-fast ease-standard">
            <i className="fa-solid fa-users text-[16px]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
