---
title: "Advanced RAG Patterns"
category: "AI Engineering Insights"
module: "Module 2: AI Engineering Insights"
readTime: "15 min read"
order: 2
summary: "Beyond naive retrieval — chunking, re-ranking, and hybrid search patterns that actually work."
---

## Why Naive RAG Disappoints

Stuffing the top-k chunks into the prompt gets you 70% of the way and then plateaus. The failure
modes are retrieval, not generation: wrong chunks in, wrong answer out.

## Patterns That Help

- **Better chunking** — split on structure, not fixed token counts.
- **Hybrid search** — combine keyword (BM25) with vector similarity.
- **Re-ranking** — a second pass that scores retrieved chunks for relevance.
- **Query rewriting** — expand the user's question before you search.

## Measure It

Build a small eval set of question→expected-source pairs. Track retrieval hit-rate separately
from answer quality so you know which half to fix.
