"use client";

// Interactive flashcard deck (Ashwini's flip-card element) — SWIPEABLE:
// one large card at a time (no clipped text), tap/click to flip, swipe or
// arrow buttons to move through the deck, dots + counter for position.
// Colors cycle through the six fixed palettes unless a card pins its own.
//
// Usage: <FlipCards cards={[{ title, desc?, icon?, hint?, back: { headline?,
// label?, body, ctaText?, ctaHref? }, palette? }]} />
// Lesson markdown authors decks via a ```flashcards fence (see lib/flashcards.js).

import { useRef, useState } from "react";

const PALETTES = [
  { iconBg: "#f3e8ff", gradient: "linear-gradient(135deg,#5b21b6,#7c3aed)" },
  { iconBg: "#fff7ed", gradient: "linear-gradient(135deg,#b45309,#f59e0b)" },
  { iconBg: "#e0f2fe", gradient: "linear-gradient(135deg,#0e7490,#0891b2)" },
  { iconBg: "#dcfce7", gradient: "linear-gradient(135deg,#065f46,#10b981)" },
  { iconBg: "#fff1f2", gradient: "linear-gradient(135deg,#9f1239,#e11d48)" },
  { iconBg: "#ffedd5", gradient: "linear-gradient(135deg,#9a3412,#ea580c)" },
];

const Chevron = ({ left = false }) => (
  <svg className={`w-5 h-5 ${left ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

// One static card for grid mode (hover/tap flips it in place)
function GridCard({ card, index }) {
  const [flipped, setFlipped] = useState(false);
  const palette = card.palette || PALETTES[index % PALETTES.length];
  const back = card.back || {};
  return (
    <div
      className={`flip-card${flipped ? " flipped" : ""}`}
      role="button"
      tabIndex={0}
      onClick={() => setFlipped((f) => !f)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFlipped((f) => !f); }
      }}
    >
      <div className="flip-inner">
        <div className="flip-front">
          {card.icon ? <div className="persona-icon" style={{ background: palette.iconBg }}>{card.icon}</div> : null}
          <div className={`persona-title${card.icon || card.desc ? "" : " persona-title-solo"}`}>{card.title}</div>
          {card.desc ? <div className="persona-desc">{card.desc}</div> : null}
          {card.hint ? <div className="flip-hint">{card.hint}</div> : null}
        </div>
        <div className="flip-back" style={{ background: palette.gradient }}>
          <div className="flip-back-scroll">
            {back.headline ? <div className="flip-result">{back.headline}</div> : null}
            {back.label ? <div className="flip-result-label">{back.label}</div> : null}
            {back.body ? <div className="flip-story">{back.body}</div> : null}
          </div>
          {back.ctaText ? (
            <a className="flip-cta" href={back.ctaHref || "#"} onClick={(e) => e.stopPropagation()}>
              {back.ctaText} →
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function FlipCards({ cards = [], layout = "deck" }) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const touchX = useRef(null);
  if (!cards.length) return null;

  // grid: all cards side by side in a row, each flips in place (no carousel)
  if (layout === "grid") {
    return (
      <div className="flip-grid">
        {cards.map((c, i) => <GridCard key={i} card={c} index={i} />)}
      </div>
    );
  }

  const card = cards[idx];
  const palette = card.palette || PALETTES[idx % PALETTES.length];
  const back = card.back || {};
  const go = (d) => {
    setFlipped(false);
    setIdx((i) => (i + d + cards.length) % cards.length);
  };

  return (
    <div className="flashdeck">
      <div
        className={`flip-card single${flipped ? " flipped" : ""}`}
        role="button"
        tabIndex={0}
        onClick={() => setFlipped((f) => !f)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFlipped((f) => !f); }
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        <div className="flip-inner">
          <div className="flip-front">
            {card.icon ? (
              <div className="persona-icon" style={{ background: palette.iconBg }}>{card.icon}</div>
            ) : null}
            <div className={`persona-title${card.icon || card.desc ? "" : " persona-title-solo"}`}>{card.title}</div>
            {card.desc ? <div className="persona-desc">{card.desc}</div> : null}
            {card.hint ? <div className="flip-hint">{card.hint}</div> : null}
          </div>
          <div className="flip-back" style={{ background: palette.gradient }}>
            <div className="flip-back-scroll">
              {back.headline ? <div className="flip-result">{back.headline}</div> : null}
              {back.label ? <div className="flip-result-label">{back.label}</div> : null}
              {back.body ? <div className="flip-story">{back.body}</div> : null}
            </div>
            {back.ctaText ? (
              <a className="flip-cta" href={back.ctaHref || "#"} onClick={(e) => e.stopPropagation()}>
                {back.ctaText} →
              </a>
            ) : null}
          </div>
        </div>
      </div>

      {/* arrows float in the whitespace beside the card, vertically centered */}
      <button type="button" aria-label="Previous card" className="flashdeck-arrow prev" onClick={() => go(-1)}>
        <Chevron left />
      </button>
      <button type="button" aria-label="Next card" className="flashdeck-arrow next" onClick={() => go(1)}>
        <Chevron />
      </button>

      <div className="flashdeck-controls">
        <div className="flashdeck-dots">
          {cards.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Card ${i + 1}`}
              className={`flashdeck-dot${i === idx ? " active" : ""}`}
              onClick={() => { setFlipped(false); setIdx(i); }}
            />
          ))}
        </div>
      </div>
      <div className="flashdeck-counter">{idx + 1} / {cards.length}</div>
    </div>
  );
}
