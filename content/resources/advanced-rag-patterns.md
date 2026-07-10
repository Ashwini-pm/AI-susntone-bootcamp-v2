---
title: "Advanced RAG Patterns"
category: "AI Engineering Insights"
module: "Module 2: AI Engineering Insights"
readTime: "15 min read"
order: 2
summary: "Beyond naive retrieval: chunking, re-ranking, and hybrid search patterns that actually work."
video: "https://www.youtube.com/watch?v=T-D1OfcDW1M"
quiz:
  - q: "Where do most naive RAG failures come from?"
    options:
      - "The model generating badly"
      - "Retrieval bringing the wrong chunks"
      - "The prompt being too short"
      - "Token limits"
    answer: 1
    explanation: "Wrong chunks in, wrong answer out. Fix retrieval before blaming the model."
  - q: "Which patterns improve retrieval quality?"
    options:
      - "Structure-aware chunking"
      - "Hybrid search (BM25 + vectors)"
      - "Re-ranking retrieved chunks"
      - "Making the model bigger"
    answer: [0, 1, 2]
    multi: true
    explanation: "Chunking, hybrid search, and re-ranking all attack retrieval. Model size does not fix bad retrieval."
---

## Why Naive RAG Disappoints

Stuffing the top-k chunks into the prompt gets you 70% of the way and then plateaus. The failure
modes are retrieval, not generation: wrong chunks in, wrong answer out.

## Patterns That Help

- **Better chunking**: split on structure, not fixed token counts.
- **Hybrid search**: combine keyword (BM25) with vector similarity.
- **Re-ranking**: a second pass that scores retrieved chunks for relevance.
- **Query rewriting**: expand the user's question before you search.

## Key Terms

Tap a card to flip it.

```flashcards
Chunking :: Splitting documents into retrievable pieces. Split on structure (headings, paragraphs), not fixed token counts.
Hybrid search :: Keyword search (BM25) plus vector similarity, combined. Catches both exact terms and meaning.
Re-ranking :: A second pass that re-scores the retrieved chunks for relevance before they reach the prompt.
Query rewriting :: Expanding or rephrasing the user's question before searching, so retrieval sees a better query.
```

## Measure It

Build a small eval set of question to expected-source pairs. Track retrieval hit-rate separately
from answer quality so you know which half to fix.
