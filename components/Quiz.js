"use client";

// Quiz (ported from the async learning product): one question at a time
// (counter top-right, Next/Submit bottom-right) -> score card ->
// "Check your answers" -> REVIEW, also one question at a time (your pick +
// correct + explanation). Supports single and multi-correct. Low-stakes:
// retake any time. No persistence.
//
// Themed: `theme="navy"` (default, Sunstone navy/gold) or `theme="purple"`
// (the async product's purple/gray design language).
import { useState } from "react";

function grade(q, sel) {
  if (sel === undefined || (q.multi && (!sel || sel.length === 0))) return "unanswered";
  if (!q.multi) return sel === q.answer ? "correct" : "wrong";
  const ans = new Set(q.answer);
  const chosen = new Set(sel);
  const correctChosen = [...chosen].filter((x) => ans.has(x)).length;
  const wrongChosen = [...chosen].filter((x) => !ans.has(x)).length;
  if (correctChosen === ans.size && wrongChosen === 0) return "correct";
  if (correctChosen > 0) return "partial";
  return "wrong";
}

const VERDICT = { correct: "Correct. ", partial: "Partially correct. ", wrong: "Not quite. " };

const THEMES = {
  navy: {
    card: "rounded-lg border border-outline-variant bg-white p-6 sm:p-8",
    eyebrow: "text-xs font-bold uppercase tracking-wider text-navy/40",
    counter: "text-sm font-bold text-navy bg-navy-alt rounded-full px-3 py-1",
    question: "mt-4 text-lg font-bold text-navy",
    option: "border-outline-variant",
    optionHover: "hover:border-navy/40",
    optionChosen: "border-navy bg-navy-alt",
    chip: (chosen) => (chosen ? "border-navy text-navy" : "border-navy/30 text-navy/40"),
    optionText: "flex-1 text-navy",
    pickLabel: "text-[10px] font-bold uppercase tracking-wider text-navy/40",
    explanation: "mt-4 rounded-lg bg-navy-alt p-3 text-sm text-navy/80",
    explanationLead: "font-bold text-navy",
    ghostBtn: "text-sm font-semibold text-navy/50 hover:text-navy",
    primaryBtn: "rounded-lg bg-navy hover:bg-navy-hover text-white font-semibold px-6 py-3 transition",
    submitBtn: "rounded-lg bg-gold hover:brightness-110 text-on-surface font-bold px-6 py-3 transition disabled:opacity-50",
    scoreCard: "rounded-lg border border-outline-variant bg-white p-10 text-center",
    scoreText: "text-2xl font-extrabold text-navy",
    scoreTitle: "mt-4 text-2xl font-extrabold text-navy",
    scoreSub: "mt-1 text-navy/60",
    secondaryBtn: "rounded-lg border border-navy/20 hover:border-navy/40 text-navy font-semibold px-6 py-3 transition",
  },
  purple: {
    card: "rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 shadow-sm",
    eyebrow: "text-xs font-bold uppercase tracking-wider text-gray-400",
    counter: "text-sm font-bold text-brand-purple bg-brand-purple/10 rounded-full px-3 py-1",
    question: "mt-4 text-lg font-bold text-gray-900",
    option: "border-gray-200",
    optionHover: "hover:border-brand-purple/40 hover:bg-brand-purple/[0.02]",
    optionChosen: "border-brand-purple bg-brand-purple/5",
    chip: (chosen) => (chosen ? "border-brand-purple text-brand-purple" : "border-gray-300 text-gray-400"),
    optionText: "flex-1 text-gray-700",
    pickLabel: "text-[10px] font-bold uppercase tracking-wider text-gray-400",
    explanation: "mt-4 rounded-xl bg-gray-50 p-4 text-sm text-gray-600",
    explanationLead: "font-bold text-gray-900",
    ghostBtn: "text-sm font-semibold text-gray-400 hover:text-gray-700",
    primaryBtn: "rounded-lg bg-brand-purple hover:bg-brand-purple-dark text-white font-semibold px-6 py-3 shadow-md transition",
    submitBtn: "rounded-lg bg-brand-purple hover:bg-brand-purple-dark text-white font-bold px-6 py-3 shadow-md transition disabled:opacity-50",
    scoreCard: "rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm",
    scoreText: "text-2xl font-extrabold text-gray-900",
    scoreTitle: "mt-4 text-2xl font-extrabold text-gray-900",
    scoreSub: "mt-1 text-gray-500",
    secondaryBtn: "rounded-lg border border-gray-200 hover:border-gray-300 text-gray-700 font-semibold px-6 py-3 transition",
  },
};

export default function Quiz({ questions, theme = "navy" }) {
  const t = THEMES[theme] || THEMES.navy;
  const [mode, setMode] = useState("quiz"); // quiz | result | review
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const total = questions.length;
  const score = questions.reduce((a, qq, i) => a + (grade(qq, answers[i]) === "correct" ? 1 : 0), 0);
  const isChosen = (qi, oi) => {
    const s = answers[qi];
    return Array.isArray(s) ? s.includes(oi) : s === oi;
  };
  const select = (qi, oi) => {
    const qq = questions[qi];
    setAnswers((a) => {
      if (!qq.multi) return { ...a, [qi]: oi };
      const cur = Array.isArray(a[qi]) ? a[qi] : [];
      return { ...a, [qi]: cur.includes(oi) ? cur.filter((x) => x !== oi) : [...cur, oi] };
    });
  };
  const retake = () => { setAnswers({}); setStep(0); setMode("quiz"); };
  const submit = () => setMode("result");

  // SCORE CARD
  if (mode === "result") {
    const allCorrect = score === total;
    return (
      <div className={t.scoreCard}>
        <div className="grid place-items-center w-20 h-20 rounded-full mx-auto" style={{ background: allCorrect ? "#E0F5EB" : "#FFF3DA" }}>
          <span className={t.scoreText}>{score}/{total}</span>
        </div>
        <h2 className={t.scoreTitle}>
          {allCorrect ? "Perfect score" : score >= total / 2 ? "Nicely done" : "Good attempt"}
        </h2>
        <p className={t.scoreSub}>{allCorrect ? "You clearly get this." : "Check your answers to see what to revisit."}</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <button onClick={() => { setStep(0); setMode("review"); }} className={t.primaryBtn}>Check your answers</button>
          <button onClick={retake} className={t.secondaryBtn}>Retake</button>
        </div>
      </div>
    );
  }

  // QUIZ or REVIEW: single-question card
  const reveal = mode === "review";
  const q = questions[step];
  const res = grade(q, answers[step]);
  const answered = res !== "unanswered";

  return (
    <div className={t.card}>
      <div className="flex items-center justify-between">
        <div className={t.eyebrow}>
          {reveal ? "Review" : q.multi ? "Select all that apply" : "Pick one"}
        </div>
        <span className={t.counter}>{step + 1} / {total}</span>
      </div>

      <h3 className={t.question}>{q.q}</h3>

      <div className="mt-4 space-y-2">
        {q.options.map((opt, oi) => {
          const chosen = isChosen(step, oi);
          const correctOpt = q.multi ? q.answer.includes(oi) : q.answer === oi;
          let style;
          if (reveal && correctOpt) style = { background: "#E0F5EB", borderColor: "#40BF7F" };
          else if (reveal && chosen && !correctOpt) style = { borderColor: "#910808" };
          return (
            <button
              key={oi}
              disabled={reveal}
              onClick={() => select(step, oi)}
              style={style}
              className={`w-full text-left flex items-center gap-3 rounded-lg border px-4 py-3 text-sm transition ${
                !reveal && chosen ? t.optionChosen : t.option
              } ${reveal ? "cursor-default" : t.optionHover}`}
            >
              <span className={`grid place-items-center w-5 h-5 ${q.multi ? "rounded" : "rounded-full"} border text-[10px] ${t.chip(chosen)}`}>
                {chosen && !reveal ? <i className="fa-solid fa-check" /> : String.fromCharCode(65 + oi)}
              </span>
              <span className={t.optionText}>{opt}</span>
              {reveal && correctOpt && <i className="fa-solid fa-check" style={{ color: "#26734C" }} />}
              {reveal && chosen && !correctOpt && <i className="fa-solid fa-xmark" style={{ color: "#910808" }} />}
              {reveal && chosen && <span className={t.pickLabel}>your pick</span>}
            </button>
          );
        })}
      </div>

      {/* explanation (review only) */}
      {reveal && (
        <div className={t.explanation}>
          <span className={t.explanationLead}>{VERDICT[res] || ""}</span>{q.explanation}
        </div>
      )}

      {/* bottom row */}
      <div className="mt-8 flex items-center justify-between">
        {step > 0 ? (
          <button onClick={() => setStep((s) => s - 1)} className={t.ghostBtn}>← Previous</button>
        ) : reveal ? (
          <button onClick={() => setMode("result")} className={t.ghostBtn}>← Back to score</button>
        ) : <span />}

        {reveal ? (
          step < total - 1 ? (
            <button onClick={() => setStep((s) => s + 1)} className={t.primaryBtn}>Next →</button>
          ) : (
            <button onClick={() => setMode("result")} className={t.primaryBtn}>Back to score</button>
          )
        ) : step < total - 1 ? (
          <button onClick={() => setStep((s) => s + 1)} disabled={!answered} className={`${t.primaryBtn} disabled:opacity-50`}>Next question →</button>
        ) : (
          <button onClick={submit} disabled={!answered} className={t.submitBtn}>Submit answers</button>
        )}
      </div>
    </div>
  );
}
