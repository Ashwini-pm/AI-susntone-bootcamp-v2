---
title: "Agents & Tools"
module: "Module 4"
dayLabel: "Day 4"
audioMins: 14
reward: "Unlocks the Day 5 deploy checklist"
formVariant: "daily"
taskTitle: "Day 4: Task & LIP Submission"
taskDescription: "Submit your simple agent and your LinkedIn Post (LIP) reflecting on today's learning to unlock Day 5 content."
---

## Giving the Model Hands

_(Placeholder content for gating tests.)_ A plain model can only talk. An **agent** can act — it
decides which tool to call, runs it, reads the result, and continues. Today you give a model a
tool and let it take a real action.

## Tools, Simply

A tool is just a function the model is allowed to call: search the web, hit an API, query data,
run code. You describe the tool; the model decides when to use it and with what arguments.

- Describe each tool clearly (name, what it does, inputs).
- Let the model choose — then run the call and feed the result back.
- Loop until the task is done.

> This is the frontier most freshers haven't touched — and exactly what recruiters ask about.

## Keeping Agents on Rails

Agents can wander. Constrain them: limit the steps, validate tool inputs, and stop when the goal
is met. Reliability beats cleverness.

## Today's Task

1. Define one tool (e.g. a calculator, a search, or a data lookup).
2. Let a model call it to answer a question it couldn't answer alone.
3. Push your code to a public repo.
4. Submit the repo link below.
