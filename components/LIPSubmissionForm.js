"use client";

// Reusable Learn-in-Public / task submission form. Drop it into any day page.
// variant="daily": email + technical task URL + LinkedIn post URL  -> "Submit & Unlock {next}"
// variant="final": email + GitHub repo URL + demo video URL        -> "Submit Final Project"
//
// Open site: anyone can try, but submissions are @sunstone.in-only. Every valid submission is logged
// to Tasks_LIPs via /api/submit (which also reads enrolment). We then show, in-app:
//   enrolled     -> "Congratulations, logged ✅"
//   not enrolled -> "You're not enrolled" (still logged, for behaviour data)
import { useState } from "react";

const FIELD_SETS = {
  daily: [
    { name: "email", label: "EMAIL ADDRESS", type: "email", icon: "mail", placeholder: "you@sunstone.in" },
    { name: "tech_url", label: "TECHNICAL TASK URL (GITHUB/COLAB)", type: "url", icon: "code", placeholder: "https://github.com/yourusername/repo" },
    { name: "linkedin_url", label: "LINKEDIN POST URL", type: "url", icon: "link", placeholder: "https://linkedin.com/posts/..." },
  ],
  final: [
    { name: "email", label: "EMAIL ADDRESS", type: "email", icon: "mail", placeholder: "you@sunstone.in" },
    { name: "repo_url", label: "GITHUB REPO URL", type: "url", icon: "code", placeholder: "https://github.com/yourusername/final-project" },
    { name: "video_url", label: "DEMO VIDEO URL", type: "url", icon: "smart_display", placeholder: "https://youtu.be/..." },
  ],
};

export default function LIPSubmissionForm({ daySlug = "day-1", variant = "daily", nextLabel = "Day 2" }) {
  const fields = FIELD_SETS[variant] || FIELD_SETS.daily;
  const [values, setValues] = useState({});
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [enrolled, setEnrolled] = useState(false);

  function update(name, v) {
    setValues((s) => ({ ...s, [name]: v }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    for (const f of fields) {
      const v = (values[f.name] || "").trim();
      if (!v) {
        setError(`Please fill in ${f.label.toLowerCase()}.`);
        return;
      }
      if (f.name === "email" && !/^[^@\s]+@sunstone\.in$/i.test(v)) {
        setError("Please use your @sunstone.in email — personal emails can't submit here.");
        return;
      }
      if (f.type === "url" && !/^https?:\/\/.+/i.test(v)) {
        setError(`${f.label} should be a full URL (https://…).`);
        return;
      }
    }
    setError("");
    setSubmitting(true);

    const email = (values.email || "").trim();
    const url1 = (values.tech_url || values.repo_url || "").trim();
    const url2 = (values.linkedin_url || values.video_url || "").trim();

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, day: daySlug, subtype: variant, url1, url2 }),
      });
      const data = await res.json();
      if (!data.ok) {
        setError(data.error || "Something went wrong — please try again.");
        setSubmitting(false);
        return;
      }
      setEnrolled(!!data.enrolled);
      setDone(true);
    } catch (err) {
      setError("Couldn't submit — check your connection and try again.");
    }
    setSubmitting(false);
  }

  if (done && enrolled) {
    return (
      <div className="text-center py-10">
        <div className="w-16 h-16 rounded-full bg-green-500 text-white flex items-center justify-center text-3xl mx-auto mb-4">
          ✓
        </div>
        <h3 className="font-headline-md text-headline-md text-primary mb-2">Congratulations — logged! ✅</h3>
        <p className="text-body-md text-on-surface-variant">
          {variant === "final"
            ? "Your final project is in. We'll be in touch on email."
            : `Nice work — your submission is recorded. ${nextLabel} unlocks on schedule; keep an eye on email and WhatsApp.`}
        </p>
      </div>
    );
  }

  if (done && !enrolled) {
    return (
      <div className="text-center py-10">
        <div className="w-16 h-16 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center mx-auto mb-4">
          <span className="material-symbols-outlined text-3xl">info</span>
        </div>
        <h3 className="font-headline-md text-headline-md text-primary mb-2">You&apos;re not enrolled</h3>
        <p className="text-body-md text-on-surface-variant max-w-md mx-auto">
          This email isn&apos;t on the enrolled list for the bootcamp, so this won&apos;t count toward your
          progress. If that doesn&apos;t sound right, reach out to the team and we&apos;ll sort it out.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {fields.map((f) => (
        <div key={f.name}>
          <label className="block text-label-sm font-label-sm uppercase tracking-wider text-on-surface-variant mb-2">
            {f.label}
          </label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
              {f.icon}
            </span>
            <input
              type={f.type}
              value={values[f.name] || ""}
              onChange={(e) => update(f.name, e.target.value)}
              placeholder={f.placeholder}
              disabled={submitting}
              className="block w-full pl-10 pr-3 py-3 border border-outline-variant rounded-md bg-surface-container-lowest text-primary focus:border-secondary focus:ring-0 focus:outline-none transition-colors disabled:opacity-60"
            />
          </div>
        </div>
      ))}
      {error && <p className="text-error text-label-md">{error}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="w-full md:w-auto bg-primary text-on-primary px-8 py-3.5 font-label-md rounded-full hover:bg-surface-tint transition-all active:scale-95 inline-flex items-center justify-center gap-2 disabled:opacity-60"
      >
        {submitting ? "Submitting…" : variant === "final" ? "Submit Final Project" : `Submit & Unlock ${nextLabel}`}
        {!submitting && <span className="material-symbols-outlined">arrow_forward</span>}
      </button>
    </form>
  );
}
