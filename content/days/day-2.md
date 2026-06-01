---
title: "Prompt Engineering"
module: "Module 2"
dayLabel: "Day 2"
audioMins: 11
reward: "Unlocks the Day 3 API starter kit"
formVariant: "daily"
taskTitle: "Day 2: Task & LIP Submission"
taskDescription: "Submit your prompt-pattern experiment and your LinkedIn Post (LIP) reflecting on today's learning to unlock Day 3 content."
---

## Why Prompting Is a Skill

_(Placeholder content for gating tests.)_ Prompting is how you program a model in plain
language. The same model can feel useless or brilliant depending on how you frame the ask. Today
you'll build a small library of patterns you can reuse for the rest of the bootcamp.

## The Four-Part Prompt

Every reliable prompt has the same skeleton: **role, task, context, format**. Tell the model who
it is, what to do, what it's working with, and how to return the result.

- **Role** — "You are a senior backend engineer."
- **Task** — "Review this function for edge cases."
- **Context** — paste the code / docs / constraints.
- **Format** — "Return a bulleted list, most severe first."

> Vague in, vague out. Specific framing is the whole game.

## Few-Shot & Chain-of-Thought

Show the model one or two examples of the output you want (few-shot), and for anything non-trivial
ask it to reason step by step (chain-of-thought). Both reliably lift quality.

## Today's Task

1. Pick one real task you do often (summarise notes, draft an email, debug code).
2. Write a four-part prompt for it and test it on Claude or ChatGPT.
3. Iterate twice — note what changed between v1 and v3.
4. Share your before/after in a public repo or doc and submit the link below.
