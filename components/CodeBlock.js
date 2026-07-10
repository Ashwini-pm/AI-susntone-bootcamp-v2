"use client";

// Code block with a copy button — used by Markdown.js for every fenced block,
// so each command a student must run is one click to copy. Dark block style,
// inline SVG icons (no icon-font dependency on lesson pages).
import { useState } from "react";

export default function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable (http/permissions) — button just does nothing */
    }
  };
  return (
    <div className="relative my-6">
      <pre className="bg-gray-900 text-gray-100 p-4 pr-24 rounded-lg overflow-x-auto text-[15px] font-mono leading-relaxed">
        {code}
      </pre>
      <button
        onClick={copy}
        aria-label="Copy to clipboard"
        className={`absolute top-2.5 right-2.5 flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
          copied ? "bg-green-500/20 text-green-300" : "bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white"
        }`}
      >
        {copied ? (
          <>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            Copied
          </>
        ) : (
          <>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="11" height="11" rx="2" />
              <path d="M5 15V5a2 2 0 0 1 2-2h10" />
            </svg>
            Copy
          </>
        )}
      </button>
    </div>
  );
}
