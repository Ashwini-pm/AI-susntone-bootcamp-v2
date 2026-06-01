"use client";

// Resources hub left column: dynamic heading + expand/collapse module accordions.
// Heading reflects the currently-open module (e.g. click "AI Engineering Insights" → heading changes);
// collapse it again and the heading returns to the default hub title.
import { useState } from "react";
import Link from "next/link";
import { modules, RESOURCE_HUB_TITLE } from "@/lib/resources";

export default function ResourceHub() {
  const [openId, setOpenId] = useState(null); // single-open accordion
  const openModule = modules.find((m) => m.id === openId);
  const heading = openModule ? openModule.name : RESOURCE_HUB_TITLE;

  return (
    <div className="flex-1 flex flex-col gap-12 w-full">
      {/* Hero */}
      <section className="flex flex-col gap-6">
        <div className="flex items-center gap-2 text-label-sm font-label-sm text-on-surface-variant">
          <span>Home</span>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <span className="text-on-surface">Resources</span>
        </div>
        <h1 className="text-display-lg-mobile md:text-display-lg font-display-lg-mobile md:font-display-lg text-on-surface transition-all">
          {heading}
        </h1>
        <p className="text-body-lg font-body-lg text-on-surface-variant max-w-3xl">
          Master placement trends, discover AI engineering workflows, and find all the necessary bootcamp guides in one
          structured hub.
        </p>
      </section>

      {/* Modules */}
      <section className="flex flex-col gap-4">
        {modules.map((m) => {
          const isOpen = m.id === openId;
          return (
            <div
              key={m.id}
              className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl overflow-hidden shadow-sm"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : m.id)}
                aria-expanded={isOpen}
                className="w-full text-left p-6 bg-surface flex items-center gap-4 border-b border-outline-variant/20 hover:bg-surface-container/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-DEFAULT bg-surface-container flex items-center justify-center text-label-md font-label-md font-bold text-on-surface">
                  {m.n}
                </div>
                <div className="flex-1">
                  <h3 className="text-headline-md font-headline-md text-on-surface text-lg">
                    Module {m.n}: {m.name}
                  </h3>
                  <p className="text-label-sm font-label-sm text-on-surface-variant mt-1">{m.lessons.length} lessons</p>
                </div>
                <span className={`material-symbols-outlined text-on-surface-variant transition-transform ${isOpen ? "" : "rotate-180"}`}>
                  expand_less
                </span>
              </button>

              {isOpen && (
                <div className="flex flex-col py-2">
                  {m.lessons.map((l, i) => (
                    <Link
                      key={l.slug}
                      href={`/resource/${l.slug}`}
                      className={`flex items-center justify-between px-6 py-4 hover:bg-surface-bright transition-colors group/lesson ${
                        i > 0 ? "border-t border-outline-variant/10" : ""
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-label-sm font-label-sm text-on-surface-variant w-4 text-right">{i + 1}</span>
                        <span className="material-symbols-outlined text-on-surface-variant text-[20px] group-hover/lesson:text-secondary transition-colors">
                          article
                        </span>
                        <span className="text-body-md font-body-md text-on-surface">{l.title}</span>
                      </div>
                      <span className="text-label-sm font-label-sm text-on-surface-variant">{l.readTime}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
