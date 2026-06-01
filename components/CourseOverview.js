"use client";

// Resource-page sidebar "Course Overview": shows all modules; the module containing the current
// resource is expanded by default, its lessons are navigable links, and the current one is highlighted.
import { useState } from "react";
import Link from "next/link";
import { modules, moduleForSlug } from "@/lib/resources";

export default function CourseOverview({ currentSlug }) {
  const activeModule = moduleForSlug(currentSlug);
  const [openId, setOpenId] = useState(activeModule ? activeModule.id : modules[0]?.id);

  return (
    <div className="glass-panel rounded-xl p-6 ambient-shadow">
      <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-4 flex items-center gap-2">
        <span className="material-symbols-outlined text-[16px]">list_alt</span> Course Overview
      </h3>
      <div className="space-y-3">
        {modules.map((m) => {
          const isOpen = m.id === openId;
          return (
            <div
              key={m.id}
              className={`rounded-lg p-3 transition-colors ${
                isOpen ? "border border-outline-variant/30 bg-surface-container/30" : "border border-transparent hover:border-outline-variant/30"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : m.id)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                      isOpen ? "bg-surface-container-high text-on-surface" : "bg-surface-container-high/50 text-on-surface-variant"
                    }`}
                  >
                    {m.n}
                  </div>
                  <div>
                    <h4 className={`font-label-md text-label-md leading-tight ${isOpen ? "text-primary" : "text-on-surface-variant"}`}>
                      {m.name}
                    </h4>
                    <p className="font-body-md text-on-surface-variant/70 text-[11px]">{m.lessons.length} lessons</p>
                  </div>
                </div>
                <span className={`material-symbols-outlined text-[18px] ${isOpen ? "text-on-surface-variant" : "text-on-surface-variant/40"}`}>
                  {isOpen ? "expand_less" : "expand_more"}
                </span>
              </button>

              {isOpen && (
                <div className="mt-4 space-y-1 pl-2">
                  {m.lessons.map((l, i) => {
                    const current = l.slug === currentSlug;
                    return (
                      <Link
                        key={l.slug}
                        href={`/resource/${l.slug}`}
                        className={`flex items-center justify-between p-2 -mx-2 rounded transition-colors ${
                          current
                            ? "bg-surface-container-high/50 border border-secondary/20 text-secondary"
                            : "text-on-surface-variant/70 hover:text-primary hover:bg-surface-container/40"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="material-symbols-outlined text-[16px]"
                            style={current ? { fontVariationSettings: "'FILL' 1" } : undefined}
                          >
                            {current ? "task_alt" : "play_circle"}
                          </span>
                          <span className={`text-xs ${current ? "font-medium" : ""}`}>
                            {i + 1}. {l.title}
                          </span>
                        </div>
                        <span className="text-[10px]">{l.readTime.replace(" read", "")}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
