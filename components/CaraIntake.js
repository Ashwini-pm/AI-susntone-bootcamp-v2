"use client";

import { useEffect, useRef, useState } from "react";

const PROGRAM_OPTIONS = [
  "B.Tech — 2027 batch",
  "B.Tech — 2028 batch",
  "BBA — 2027 batch",
  "BBA — 2028 batch",
  "BCA — 2027 batch",
  "BCA — 2028 batch",
  "MBA — 2027 batch",
  "MBA — 2028 batch",
  "MCA — 2027 batch",
  "MCA — 2028 batch",
  "Other",
];

// Email-first, any valid email (dedup happens later in the sheet). Field names match the
// backend payload keys (name/email/phone/program/cgpa/build_idea/why).
const intakeFlow = [
  { divider: "Your details" },
  {
    bot: "First — what's the best email to reach you on? We'll send your application status here.",
    type: "email",
    field: "email",
    placeholder: "you@example.com",
    validate: (v) =>
      /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim()) || "That doesn't look like a valid email.",
    reply: () => "Perfect — got it.",
  },
  {
    bot: "And your full name?",
    type: "text",
    field: "name",
    placeholder: "Your name",
    reply: (v) => `Hi ${v.trim().split(" ")[0]} — great to have you.`,
  },
  {
    bot: "Your WhatsApp number? This is how we'll reach out if you're selected.",
    type: "tel",
    field: "phone",
    placeholder: "+91 9876543210",
    validate: (v) => v.replace(/\D/g, "").length >= 10 || "That doesn't look like a full number.",
  },
  {
    bot: "Which program are you in?",
    type: "select",
    field: "program",
    options: PROGRAM_OPTIONS,
  },
  {
    bot: "And your current CGPA?",
    type: "text",
    field: "cgpa",
    placeholder: "e.g. 8.2",
    validate: (v) => {
      const n = parseFloat(v);
      return (!Number.isNaN(n) && n >= 0 && n <= 10) || "Enter a CGPA between 0 and 10.";
    },
    reply: () => "Got it. Just two more questions.",
  },
  { divider: "The fun part" },
  {
    bot: "In one or two sentences — what would you want to build in the bootcamp? Doesn't have to be polished.",
    type: "textarea",
    field: "build_idea",
    placeholder: "A study buddy that quizzes me from my own sem notes...",
    hint: "No wrong answers. Specific beats vague.",
  },
  {
    bot: "Last one — why this, why now? (~100 words)",
    type: "textarea",
    field: "why",
    placeholder: "Tell us what's pulling you to this...",
    hint: "Honest beats formal. Real beats polished.",
  },
];

const TOTAL = intakeFlow.filter((s) => !s.divider).length;

export default function CaraIntake() {
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([]); // {role:'bot'|'user'|'divider', text}
  const [answers, setAnswers] = useState({});
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const idxRef = useRef(0); // pointer into intakeFlow (the step currently being asked)
  const answeredRef = useRef(0);
  const scrollRef = useRef(null);
  const timers = useRef([]);
  const userIdRef = useRef(null); // random 6-digit ID, minted when the session starts

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, typing]);

  const delay = (fn, ms) => {
    const t = setTimeout(fn, ms);
    timers.current.push(t);
  };

  // Walk forward from `from`, emitting dividers, until the next question. Returns its index or -1.
  function presentFrom(from) {
    let i = from;
    const dividers = [];
    while (i < intakeFlow.length && intakeFlow[i].divider) {
      dividers.push(intakeFlow[i].divider);
      i++;
    }
    if (i >= intakeFlow.length) {
      finish();
      return;
    }
    idxRef.current = i;
    if (dividers.length) {
      setMessages((m) => [...m, ...dividers.map((d) => ({ role: "divider", text: d }))]);
    }
    setTyping(true);
    delay(() => {
      setTyping(false);
      setMessages((m) => [...m, { role: "bot", text: intakeFlow[i].bot }]);
    }, 650);
  }

  function start() {
    // Mint the 6-digit User ID once, at session start (browser-only → no hydration mismatch).
    if (!userIdRef.current) {
      userIdRef.current = String(Math.floor(100000 + Math.random() * 900000));
    }
    setStarted(true);
    presentFrom(0);
  }

  function finish() {
    const payload = { type: "registration", userId: userIdRef.current, ...answersRefValue() };
    try {
      window.caraAnswers = payload;
      window.localStorage.setItem("caraApplication", JSON.stringify(payload));
    } catch (e) {}
    // POST to our OWN server route (same-origin) — the Apps Script URL stays off the frontend.
    // The /api/register function forwards it to the backend.
    try {
      fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => {});
    } catch (e) {}
    setTyping(true);
    delay(() => {
      setTyping(false);
      setDone(true);
    }, 650);
  }

  // answers state can be stale inside closures; keep a ref mirror
  const answersRef = useRef({});
  const answersRefValue = () => answersRef.current;

  function submit(raw) {
    const step = intakeFlow[idxRef.current];
    if (!step || step.divider) return;
    const v = (raw ?? value).trim();
    if (!v) return;
    if (step.validate) {
      const res = step.validate(v);
      if (res !== true) {
        setError(typeof res === "string" ? res : "Please check that answer.");
        return;
      }
    }
    setError("");
    const next = { ...answersRef.current, [step.field]: v };
    answersRef.current = next;
    answeredRef.current += 1;
    setAnswers(next);
    setValue("");

    const append = [{ role: "user", text: v }];
    if (step.reply) append.push({ role: "bot", text: step.reply(v) });
    setMessages((m) => [...m, ...append]);

    delay(() => presentFrom(idxRef.current + 1), step.reply ? 500 : 250);
  }

  const step = started && !done ? intakeFlow[idxRef.current] : null;
  const answeredCount = Object.keys(answers).length;
  const pct = Math.round((answeredCount / TOTAL) * 100);

  return (
    <div
      id="apply"
      className="glass-card rounded-lg shadow-xl overflow-hidden flex flex-col min-h-[600px] scroll-mt-24"
    >
      {/* Header */}
      <div className="p-6 border-b border-outline-variant flex items-center justify-between bg-surface-container-low">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-on-primary font-headline-md">
              C
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-success border-2 border-white rounded-full" />
          </div>
          <div>
            <h3 className="font-label-md text-label-md leading-tight">Cara</h3>
            <p className="font-label-sm text-label-sm text-secondary">Admissions bot</p>
          </div>
        </div>
        {started && !done ? (
          <div className="font-label-sm text-label-sm text-on-surface-variant tabular-nums">
            {answeredCount} of {TOTAL} answered
          </div>
        ) : (
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-surface-container-high rounded-chip">
            <div className="w-2 h-2 bg-success rounded-full" />
            <span className="font-label-sm text-label-sm text-on-surface-variant">Online</span>
          </div>
        )}
      </div>

      {/* Body */}
      {!started && (
        <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-8 bg-white">
          <div className="space-y-4 max-w-md">
            <h2 className="font-headline-md text-headline-md">Chat with Cara</h2>
            <p className="text-body-md text-on-surface-variant">
              I&apos;ll walk you through a quick application — about 3 minutes, seven short questions. This is a paid,
              refundable bootcamp — pay ₹1,000 to confirm your seat, fully refunded once you complete it.
            </p>
          </div>
          <div className="w-full space-y-4">
            <div className="p-4 rounded-lg bg-surface-container text-left">
              <p className="font-label-sm text-label-sm text-on-surface-variant mb-1">What we look for</p>
              <p className="font-label-md text-label-md text-on-surface">Curiosity, not credentials</p>
            </div>
            <div className="p-4 rounded-lg bg-surface-container text-left">
              <p className="font-label-sm text-label-sm text-on-surface-variant mb-1">Estimated time</p>
              <p className="font-label-md text-label-md text-on-surface">~3 minutes · 8 questions</p>
            </div>
          </div>
          <button
            type="button"
            onClick={start}
            className="w-full bg-primary text-on-primary py-3 rounded font-label-md text-label-md hover:bg-navy-hover active:bg-navy-pressed transition-colors duration-fast ease-standard flex items-center justify-center gap-2"
          >
            Start application
            <i className="fa-solid fa-arrow-right text-[14px]" aria-hidden="true" />
          </button>
          <p className="font-label-sm text-label-sm text-on-surface-variant">By starting, you agree to our terms of admission.</p>
        </div>
      )}

      {started && !done && (
        <>
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-white">
            {messages.map((m, i) => {
              if (m.role === "divider") {
                return (
                  <div key={i} className="flex items-center gap-3 py-2">
                    <div className="h-px flex-1 bg-outline-variant" />
                    <span className="font-label-sm text-label-sm text-on-surface-variant">{m.text}</span>
                    <div className="h-px flex-1 bg-outline-variant" />
                  </div>
                );
              }
              const isUser = m.role === "user";
              return (
                <div key={i} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                  <div
                    className={
                      isUser
                        ? "bg-primary text-on-primary rounded-xl rounded-tr-sm px-4 py-3 max-w-[85%] whitespace-pre-wrap text-body-md"
                        : "bg-surface-container text-on-surface rounded-xl rounded-tl-sm px-4 py-3 max-w-[85%] whitespace-pre-wrap text-body-md"
                    }
                  >
                    {m.text}
                  </div>
                </div>
              );
            })}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-surface-container rounded-xl rounded-tl-sm px-4 py-3 flex gap-1">
                  <span className="w-2 h-2 bg-on-surface-variant/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-2 h-2 bg-on-surface-variant/40 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-2 h-2 bg-on-surface-variant/40 rounded-full animate-bounce" />
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-outline-variant bg-surface-container-low">
            {step && step.type === "select" ? (
              <div className="grid grid-cols-2 gap-2 max-h-44 overflow-y-auto">
                {step.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => submit(opt)}
                    className="text-left px-4 py-2.5 rounded border border-outline bg-white hover:border-primary hover:bg-navy-alt transition-colors duration-fast ease-standard text-body-md"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ) : step && step.type === "textarea" ? (
              <div className="flex flex-col gap-2">
                <textarea
                  value={value}
                  autoFocus
                  rows={3}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit();
                  }}
                  placeholder={step.placeholder}
                  className="w-full resize-none rounded border border-outline px-4 py-3 text-body-md focus:outline-none focus:border-primary transition-colors duration-fast ease-standard bg-white"
                />
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">Ctrl / ⌘ + Enter to send</span>
                  <button
                    type="button"
                    onClick={() => submit()}
                    className="bg-primary text-on-primary px-6 py-2 rounded font-label-md text-label-md hover:bg-navy-hover active:bg-navy-pressed transition-colors duration-fast ease-standard"
                  >
                    Send
                  </button>
                </div>
              </div>
            ) : step ? (
              <div className="flex items-center gap-2">
                <input
                  type={step.type}
                  value={value}
                  autoFocus
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") submit();
                  }}
                  placeholder={step.placeholder}
                  className="flex-1 rounded border border-outline px-4 h-12 text-body-md focus:outline-none focus:border-primary transition-colors duration-fast ease-standard bg-white"
                />
                <button
                  type="button"
                  onClick={() => submit()}
                  className="bg-primary text-on-primary w-12 h-12 rounded flex items-center justify-center hover:bg-navy-hover active:bg-navy-pressed transition-colors duration-fast ease-standard shrink-0"
                  aria-label="Send"
                >
                  <i className="fa-solid fa-arrow-up text-[16px]" aria-hidden="true" />
                </button>
              </div>
            ) : null}
            {error && <p className="text-error font-label-sm text-label-sm mt-2">{error}</p>}
            {step && step.hint && !error && (
              <p className="text-on-surface-variant font-label-sm text-label-sm mt-2">{step.hint}</p>
            )}
          </div>
        </>
      )}

      {done && (
        <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-5 bg-white">
          <div className="w-20 h-20 rounded-full bg-success text-white flex items-center justify-center">
            <i className="fa-solid fa-check text-[32px]" aria-hidden="true" />
          </div>
          <h3 className="font-headline-md text-headline-md">You&apos;re in the queue.</h3>
          <p className="text-body-md text-on-surface-variant max-w-sm">
            You&apos;ll get a confirmation email
            {answersRef.current.email ? ` at ${answersRef.current.email}` : ""} within about 15 minutes.
            If it doesn&apos;t arrive, just come back and register again.
          </p>
        </div>
      )}

      {/* Progress bar */}
      <div className="h-1.5 w-full bg-surface-container-high">
        <div
          className="h-full bg-secondary transition-all duration-500"
          style={{ width: `${done ? 100 : pct}%` }}
        />
      </div>
    </div>
  );
}
