"use client";

// Interactive community forum: ask, reply, vote, tag/category filter, Latest/Top/Unanswered
// segmentation, and thread expand/collapse. State is client-side (seeded from lib/forum.js).
// Wire to the Google Sheet / Apps Script backend later by replacing the setThreads mutations.
import { useMemo, useState } from "react";
import { CATEGORIES, seedThreads } from "@/lib/forum";

const ACCENT = "#2563eb";

function applyVote(item, dir) {
  const cur = item.userVote || null;
  let v = item.votes;
  if (cur === dir) return { ...item, votes: v + (dir === "up" ? -1 : 1), userVote: null };
  if (cur === "up") v -= 1;
  if (cur === "down") v += 1;
  return { ...item, votes: v + (dir === "up" ? 1 : -1), userVote: dir };
}

function Avatar({ avatar, size = "w-6 h-6" }) {
  if (avatar.letter) {
    return (
      <div className={`${size} rounded-full ${avatar.bg} text-surface flex items-center justify-center text-xs font-bold`}>
        {avatar.letter}
      </div>
    );
  }
  return (
    <div className={`${size} rounded-full ${avatar.bg} flex items-center justify-center text-surface shadow-sm`}>
      <span className="material-symbols-outlined text-[14px]">{avatar.icon}</span>
    </div>
  );
}

function Votes({ item, onVote, vertical = true }) {
  const up = item.userVote === "up";
  const down = item.userVote === "down";
  return (
    <div className={vertical ? "flex flex-col items-center gap-1 min-w-[40px]" : "flex items-center gap-1"}>
      <button
        onClick={onVote("up")}
        className="transition-colors"
        style={{ color: up ? ACCENT : undefined }}
        aria-label="Upvote"
      >
        <span className="material-symbols-outlined text-on-surface-variant hover:text-[#2563eb]" style={up ? { color: ACCENT, fontVariationSettings: "'FILL' 1" } : undefined}>
          expand_less
        </span>
      </button>
      <span className="font-label-md font-semibold" style={up ? { color: ACCENT } : down ? { color: ACCENT } : undefined}>
        {item.votes}
      </span>
      <button onClick={onVote("down")} className="transition-colors" aria-label="Downvote">
        <span className="material-symbols-outlined text-on-surface-variant hover:text-[#2563eb]" style={down ? { color: ACCENT, fontVariationSettings: "'FILL' 1" } : undefined}>
          expand_more
        </span>
      </button>
    </div>
  );
}

const TAG_CLS = "text-xs px-2 py-1 rounded-DEFAULT transition-colors";

export default function ForumBoard() {
  const [threads, setThreads] = useState(seedThreads);
  const [sort, setSort] = useState("latest"); // latest | top | unanswered
  const [filter, setFilter] = useState(null); // {type:'tag'|'category', value}
  const [expanded, setExpanded] = useState([]); // thread ids
  const [composerOpen, setComposerOpen] = useState(false);
  const [draft, setDraft] = useState({ title: "", body: "", category: CATEGORIES[1].name, tags: "" });
  const [replyDrafts, setReplyDrafts] = useState({});
  const [error, setError] = useState("");

  const isExpanded = (id) => expanded.includes(id);
  const toggleExpand = (id) => setExpanded((e) => (e.includes(id) ? e.filter((x) => x !== id) : [...e, id]));

  // derived: trending tags + category counts
  const trending = useMemo(() => {
    const counts = {};
    threads.forEach((t) => t.tags.forEach((tag) => (counts[tag] = (counts[tag] || 0) + 1)));
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([t]) => t);
  }, [threads]);
  const catCount = (name) => threads.filter((t) => t.category === name).length;

  // derived feed
  const feed = useMemo(() => {
    let list = threads.filter((t) => {
      if (filter?.type === "tag" && !t.tags.includes(filter.value)) return false;
      if (filter?.type === "category" && t.category !== filter.value) return false;
      if (sort === "unanswered" && t.replies.length > 0) return false;
      return true;
    });
    const pinned = list.filter((t) => t.pinned);
    const rest = list.filter((t) => !t.pinned);
    if (sort === "top") rest.sort((a, b) => b.votes - a.votes);
    else rest.sort((a, b) => b.createdAt - a.createdAt); // latest + unanswered
    return [...pinned, ...rest];
  }, [threads, filter, sort]);

  // actions
  const voteThread = (id) => (dir) => () =>
    setThreads((ts) => ts.map((t) => (t.id === id ? applyVote(t, dir) : t)));
  const voteReply = (tid, rid) => (dir) => () =>
    setThreads((ts) => ts.map((t) => (t.id !== tid ? t : { ...t, replies: t.replies.map((r) => (r.id === rid ? applyVote(r, dir) : r)) })));

  function submitReply(tid) {
    const body = (replyDrafts[tid] || "").trim();
    if (!body) return;
    const reply = {
      id: Date.now(),
      author: "You",
      avatar: { letter: "Y", bg: "bg-gradient-to-br from-[#2563eb] to-[#4f46e5]" },
      timeLabel: "just now",
      createdAt: Date.now(),
      body,
      votes: 0,
      userVote: null,
    };
    setThreads((ts) => ts.map((t) => (t.id !== tid ? t : { ...t, replies: [...t.replies, reply] })));
    setReplyDrafts((d) => ({ ...d, [tid]: "" }));
  }

  function submitQuestion(e) {
    e.preventDefault();
    if (!draft.title.trim() || !draft.body.trim()) {
      setError("Add a title and a question body.");
      return;
    }
    const tags = draft.tags
      .split(",")
      .map((t) => t.trim().replace(/^#/, ""))
      .filter(Boolean);
    const thread = {
      id: Date.now(),
      pinned: false,
      author: "You",
      avatar: { letter: "Y", bg: "bg-gradient-to-br from-[#2563eb] to-[#4f46e5]" },
      timeLabel: "just now",
      createdAt: Date.now(),
      category: draft.category,
      title: draft.title.trim(),
      body: draft.body.trim(),
      tags,
      votes: 1,
      userVote: "up",
      replies: [],
    };
    setThreads((ts) => [thread, ...ts]);
    setDraft({ title: "", body: "", category: CATEGORIES[1].name, tags: "" });
    setComposerOpen(false);
    setError("");
    setSort("latest");
    setFilter(null);
    setExpanded((e) => [...e, thread.id]);
  }

  const sortBtn = (key, label) => (
    <button
      onClick={() => setSort(key)}
      className={`px-4 py-1.5 font-label-md rounded-DEFAULT transition-colors ${
        sort === key ? "bg-[#2563eb]/10 text-[#2563eb]" : "text-on-surface-variant hover:bg-surface-container-low"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Left Sidebar */}
      <aside className="w-full md:w-64 flex-shrink-0 space-y-6">
        <button
          onClick={() => setComposerOpen((v) => !v)}
          className="w-full bg-[#2563eb] hover:bg-[#2563eb]/90 text-surface py-3 px-4 rounded-lg font-label-md font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm active:scale-95"
        >
          <span className="material-symbols-outlined text-sm">{composerOpen ? "close" : "add"}</span>
          {composerOpen ? "Close" : "Ask a Question"}
        </button>

        {/* Categories */}
        <div className="bg-surface rounded-xl p-5 shadow-sm border border-outline-variant/30">
          <h3 className="font-headline font-semibold mb-4 text-on-surface">Categories</h3>
          <ul className="space-y-2">
            {CATEGORIES.map((c) => {
              const active = filter?.type === "category" && filter.value === c.name;
              return (
                <li key={c.name}>
                  <button
                    onClick={() => setFilter(active ? null : { type: "category", value: c.name })}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-DEFAULT font-label-md transition-colors ${
                      active ? "bg-[#2563eb]/5 text-[#2563eb]" : "text-on-surface-variant hover:bg-surface-container-low"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">{c.icon}</span> {c.name}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${active ? "bg-[#2563eb]/10" : "bg-surface-container-low"}`}>
                      {catCount(c.name)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Trending Tags */}
        <div className="bg-surface rounded-xl p-5 shadow-sm border border-outline-variant/30">
          <h3 className="font-headline font-semibold mb-4 text-on-surface">Trending Tags</h3>
          <div className="flex flex-wrap gap-2">
            {trending.map((tag) => {
              const active = filter?.type === "tag" && filter.value === tag;
              return (
                <button
                  key={tag}
                  onClick={() => setFilter(active ? null : { type: "tag", value: tag })}
                  className={`px-3 py-1 border rounded-full text-label-sm transition-colors ${
                    active
                      ? "bg-[#2563eb]/10 border-[#2563eb]/30 text-[#2563eb]"
                      : "bg-surface-container-low hover:bg-surface-container border-outline-variant/30 text-on-surface-variant"
                  }`}
                >
                  #{tag}
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Feed */}
      <div className="flex-grow space-y-4">
        {/* Ask composer */}
        {composerOpen && (
          <form onSubmit={submitQuestion} className="bg-surface rounded-xl p-5 border border-[#2563eb]/30 shadow-sm space-y-4">
            <h3 className="font-headline font-bold text-lg">Ask the community</h3>
            <input
              autoFocus
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              placeholder="Your question, in one line"
              className="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb] text-body-md"
            />
            <textarea
              value={draft.body}
              onChange={(e) => setDraft({ ...draft, body: e.target.value })}
              rows={4}
              placeholder="Add detail — what you tried, what broke, any code/links."
              className="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb] text-body-md resize-none"
            />
            <div className="flex flex-col sm:flex-row gap-3">
              <select
                value={draft.category}
                onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                className="px-3 py-2.5 bg-surface-container-low border border-outline-variant/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb] text-body-md"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.name} value={c.name}>{c.name}</option>
                ))}
              </select>
              <input
                value={draft.tags}
                onChange={(e) => setDraft({ ...draft, tags: e.target.value })}
                placeholder="Tags, comma separated (e.g. RAG, Python)"
                className="flex-grow px-4 py-2.5 bg-surface-container-low border border-outline-variant/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb] text-body-md"
              />
            </div>
            {error && <p className="text-error text-label-md">{error}</p>}
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setComposerOpen(false)} className="px-4 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low font-label-md">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 rounded-lg bg-[#2563eb] hover:bg-[#2563eb]/90 text-surface font-label-md font-semibold active:scale-95 transition-all">
                Post Question
              </button>
            </div>
          </form>
        )}

        {/* Toolbar */}
        <div className="flex flex-wrap justify-between items-center gap-3 bg-surface p-3 rounded-lg border border-outline-variant/30 shadow-sm">
          <div className="flex gap-2">
            {sortBtn("latest", "Latest")}
            {sortBtn("top", "Top")}
            {sortBtn("unanswered", "Unanswered")}
          </div>
          {filter && (
            <button onClick={() => setFilter(null)} className="flex items-center gap-1 text-label-sm text-[#2563eb] hover:underline">
              <span className="material-symbols-outlined text-[16px]">close</span>
              {filter.type === "tag" ? `#${filter.value}` : filter.value}
            </button>
          )}
        </div>

        {feed.length === 0 && (
          <div className="bg-surface rounded-xl p-8 border border-outline-variant/30 text-center text-on-surface-variant">
            Nothing here yet. {sort === "unanswered" ? "Every question has a reply 🎉" : "Be the first to post."}
          </div>
        )}

        {/* Threads */}
        {feed.map((t) => {
          const open = isExpanded(t.id);
          return (
            <article
              key={t.id}
              className={`rounded-xl p-5 shadow-sm relative overflow-hidden transition-colors ${
                t.pinned
                  ? "bg-[#2563eb]/5 border border-[#2563eb]/20 hover:border-[#2563eb]/40"
                  : "bg-surface border border-outline-variant/30 hover:border-outline-variant/60"
              }`}
            >
              {t.pinned && <div className="absolute top-0 left-0 w-1 h-full bg-[#2563eb]" />}
              <div className="flex gap-4">
                <Votes item={t} onVote={voteThread(t.id)} />
                <div className="flex-grow min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <Avatar avatar={t.avatar} />
                    <span className="text-label-sm text-on-surface-variant font-medium">{t.author}</span>
                    <span className="text-label-sm text-on-surface-variant/50 px-1">•</span>
                    <span className="text-label-sm text-on-surface-variant">{t.timeLabel}</span>
                    {t.pinned && (
                      <span className="material-symbols-outlined text-[#2563eb] text-sm ml-auto" style={{ fontVariationSettings: "'FILL' 1" }}>
                        push_pin
                      </span>
                    )}
                    <span className={`px-2 py-0.5 bg-surface-container-low rounded text-xs text-on-surface-variant border border-outline-variant/30 ${t.pinned ? "" : "ml-auto"}`}>
                      {t.category}
                    </span>
                  </div>

                  <button onClick={() => toggleExpand(t.id)} className="block text-left w-full">
                    <h3 className="text-lg font-headline font-bold mb-2 hover:text-[#2563eb] transition-colors">{t.title}</h3>
                  </button>
                  <p className={`text-body-md text-on-surface-variant mb-4 ${open ? "" : "line-clamp-2"}`}>{t.body}</p>

                  {t.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {t.tags.map((tag) => (
                        <button
                          key={tag}
                          onClick={() => setFilter({ type: "tag", value: tag })}
                          className={`${TAG_CLS} bg-surface-container-low text-on-surface-variant hover:bg-[#2563eb]/10 hover:text-[#2563eb]`}
                        >
                          #{tag}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center gap-4 text-on-surface-variant">
                    <button onClick={() => toggleExpand(t.id)} className="flex items-center gap-1 text-label-sm hover:text-[#2563eb] transition-colors">
                      <span className="material-symbols-outlined text-sm">chat_bubble</span>
                      {t.replies.length} {t.replies.length === 1 ? "reply" : "replies"}
                    </button>
                    {t.views && (
                      <span className="flex items-center gap-1 text-label-sm">
                        <span className="material-symbols-outlined text-sm">visibility</span> {t.views} views
                      </span>
                    )}
                    <button onClick={() => toggleExpand(t.id)} className="flex items-center gap-1 text-label-sm hover:text-[#2563eb] ml-auto transition-colors">
                      {open ? "Collapse" : "Expand"}
                      <span className={`material-symbols-outlined text-sm transition-transform ${open ? "rotate-180" : ""}`}>expand_more</span>
                    </button>
                  </div>

                  {/* Expanded: replies + reply composer */}
                  {open && (
                    <div className="mt-5 pt-5 border-t border-outline-variant/30 space-y-4">
                      {t.replies.map((r) => (
                        <div key={r.id} className="flex gap-3">
                          <Votes item={r} onVote={voteReply(t.id, r.id)} />
                          <div className="flex-grow min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <Avatar avatar={r.avatar} size="w-5 h-5" />
                              <span className="text-label-sm text-on-surface-variant font-medium">{r.author}</span>
                              <span className="text-label-sm text-on-surface-variant/50 px-1">•</span>
                              <span className="text-label-sm text-on-surface-variant">{r.timeLabel}</span>
                            </div>
                            <p className="text-body-md text-on-surface">{r.body}</p>
                          </div>
                        </div>
                      ))}
                      {t.replies.length === 0 && <p className="text-label-sm text-on-surface-variant">No replies yet — be the first.</p>}

                      <div className="flex gap-2 pt-2">
                        <textarea
                          value={replyDrafts[t.id] || ""}
                          onChange={(e) => setReplyDrafts((d) => ({ ...d, [t.id]: e.target.value }))}
                          rows={2}
                          placeholder="Write a reply…"
                          className="flex-grow px-3 py-2 bg-surface-container-low border border-outline-variant/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb] text-body-md resize-none"
                        />
                        <button
                          onClick={() => submitReply(t.id)}
                          className="px-4 self-stretch rounded-lg bg-[#2563eb] hover:bg-[#2563eb]/90 text-surface font-label-md font-semibold active:scale-95 transition-all"
                        >
                          Reply
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
