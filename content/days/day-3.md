---
title: "Building with APIs"
module: "Module 3"
dayLabel: "Day 3"
audioMins: 13
reward: "Unlocks the Day 4 agent templates"
formVariant: "daily"
taskTitle: "Day 3: Task & LIP Submission"
taskDescription: "Submit your working API call and your LinkedIn Post (LIP) reflecting on today's learning to unlock Day 4 content."
---

## From Chat to Code

_(Placeholder content for gating tests.)_ Talking to a model in a chat window is useful — but the
real leverage is calling it from your own code. Today you wire a model into an app: send a
request, get structured output back, and do something with it.

## Anatomy of an API Call

- **Endpoint** — where you send the request.
- **Auth** — your API key (kept server-side, never in the browser).
- **Payload** — the model, the messages, and settings like temperature.
- **Response** — the generated text or structured JSON you parse.

> Treat the key like a password. It goes in an environment variable, not your code.

## Structured Output

Ask the model to return JSON and you can feed its answer straight into your app — no fragile string
parsing. Define the shape you want and validate what comes back.

## Today's Task

1. Make one authenticated call to a model API from a script (Python or JS).
2. Ask it to return JSON and print a parsed field from the response.
3. Push the script to a public repo.
4. Submit the repo link below.
