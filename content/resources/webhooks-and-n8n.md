---
title: "Give Your App a Doorbell: Webhooks + n8n"
category: "Day 3 · Automation with n8n"
module: "Day 3: Automation with n8n"
readTime: "25 min read"
order: 1
summary: "The day the frontend and backend started talking. A teacher's portfolio site with a built-in AI doubt-solver, a doorbell called a webhook, and n8n's one skill that runs everything."
video: "https://youtu.be/CKXzGOb9Lho"
quiz:
  - q: "A student clicks Ask AI and the question instantly lands inside the n8n workflow. n8n was NOT repeatedly checking 'has a question arrived yet?'. How did it know?"
    options:
      - "n8n checks the page every second in the background"
      - "The webpage rang n8n's webhook: a URL that wakes the workflow the instant data arrives"
      - "The teacher forwarded the question manually"
      - "Lovable and n8n are the same company, so they share data"
    answer: 1
    explanation: "That's the whole point of a webhook: you hand out a doorbell address, and the other system rings it the moment something happens. No polling, no checking. The ring IS the notification."
  - q: "Day 2's catalog pulls products from a Google Sheet on every page-open. Today's Ask AI button pushes a question to n8n the moment it's clicked. Which is which?"
    options:
      - "Both are webhooks"
      - "Catalog = API call (you ask, your schedule). Ask AI = webhook (they notify, the instant it happens)"
      - "Catalog = webhook. Ask AI = API call"
      - "Both are API calls, webhooks are something else entirely"
    answer: 1
    explanation: "The catalog reaches out and FETCHES when it wants (pull). The doubt-solver gets NOTIFIED when the student acts (push). Same two systems talking, opposite directions."
  - q: "The Ask AI button sends the student's question using POST, not GET. Why?"
    options:
      - "POST is faster than GET"
      - "GET is only for Google products"
      - "We're SENDING data (the question) to the server to process, not fetching existing data"
      - "n8n only accepts POST"
    answer: 2
    explanation: "GET asks the librarian for a book that already exists. POST hands the librarian a new form to file. A student's question is a new form: data going IN."
  - q: "The prompt said: don't hardcode the webhook URL, store it in an environment variable (VITE_N8N_WEBHOOK_URL). What's the payoff?"
    options:
      - "Environment variables make the page load faster"
      - "The URL can change (test URL today, live URL later) without touching the code, and it never sits exposed in the codebase"
      - "Lovable refuses to build without environment variables"
      - "It makes the webhook ring louder"
    answer: 1
    explanation: "The frontend just reads whatever address the variable holds. Swap test for production, rotate the URL, nothing in the code changes. Same rule as API keys: config lives in variables, not code."
  - q: "In n8n, the Gmail node's message body says: New doubt: {{ $json.query }}. What happens when a real question arrives?"
    options:
      - "The teacher gets an email literally containing the text '$json.query'"
      - "The workflow crashes because the body isn't plain text"
      - "The teacher gets an email containing the actual question, because the field references the Webhook node's live output"
      - "n8n asks the teacher to type the question manually"
    answer: 2
    explanation: "That reference was created by DRAGGING the query field from the webhook's output into the Gmail body. Whatever actually arrives flows through. Nothing hardcoded, nothing manual."
  - q: "Why did we wire a Gmail node before the AI Agent node?"
    options:
      - "Email is more important than AI"
      - "The AI Agent costs money, Gmail is free"
      - "To practice n8n's core mechanic (data flowing node to node) on something simple before adding AI into the mix"
      - "n8n workflows must always start with Gmail"
    answer: 2
    explanation: "Email-the-teacher is a useful automation on its own AND a gentle rehearsal: trigger catches data, next node uses it. Master the mechanic first, then swap in the AI."
---

Day 1 gave you the brain (LLMs, prompting). Day 2 gave you a face (the Lovable catalog) and a waiter (APIs). Today the two sides shook hands: **the frontend and the backend talked to each other for the first time.** This is the moment a webpage stops being a webpage and starts being a product.

## Today's client: a teacher who's tired of WhatsApp doubts

New problem statement, equally real: a private technology teacher (Python, AI, product building, automation) needs a website that does three jobs:

1. **Portfolio**: who they are, what they teach, what services they offer
2. **Doubt box**: students ask technical questions right on the page
3. **AI answers them**, in the chat window, without the teacher touching every message

File this pattern away for yourself: a portfolio that DOES something useful for the visitor beats a static "about me" page every single time. If you're thinking about freelance work or personal branding, this is the template.

## Same discipline, new prompt

The build followed Day 2's recipe exactly: raw idea → ChatGPT as prompting expert → "ask me clarifying questions" → final build prompt → Lovable. By now this should feel like brushing your teeth.

Here's the full prompt we generated. Read the BACKEND INTEGRATION section extra carefully, it's today's star:

```
ROLE
You are a senior Full Stack Engineer, Product Designer, and UI/UX Expert. Build a
modern, responsive landing page for a private technology educator. The website should
act as both a professional portfolio and an AI-powered doubt-solving platform. The
design should be minimal, premium, fast, and mobile-first.

PROJECT
Website Name: AI Product Engineering Academy
Tagline: Build Products. Automate Everything. Learn Future Skills.

OBJECTIVE
Create a single-page responsive website where students can learn about the teacher,
view expertise, explore services, ask technical questions, and receive AI-generated
responses through an n8n backend. This is not an LMS. It is a professional landing
page with an AI-powered doubt-solving assistant.

DESIGN STYLE
Inspired by Linear, Vercel, OpenAI, Notion. Clean, minimal, premium, mobile-first,
large whitespace, rounded cards (16px), smooth animations.
Primary: Deep Blue. Accent: Purple. Background: White. Cards: Light Gray.
Buttons: Blue Gradient.

LANDING PAGE SECTIONS
1. Hero: teacher image, name, short description, CTA buttons ("Ask a Doubt",
   "Explore Courses").
2. About Teacher: profile image, short bio.
3. Skills: attractive cards: Python, Product Building, Generative AI, AI Agents,
   n8n Automation, Claude Code, Prompt Engineering, API Integration, AI Workflows,
   MCP, RAG, LLM Applications.
4. Services: cards for Bootcamp, Python Programming, AI Automation with n8n,
   Claude Code Masterclass, Emerging AI Technologies, 1-on-1 Mentorship.
5. Why Learn With Me: Project-Based Learning, Industry Use Cases, Hands-on Sessions,
   Career Guidance, Interview Prep, Live Coding, AI-first Approach.

AI DOUBT-SOLVING SECTION (most important section)
Beautiful chat interface. Heading: "Ask Your Technical Doubt."
Text area with placeholder "Ask your question..."
Large submit button labeled "Ask AI."

BACKEND INTEGRATION
On click, send a POST request to a configured n8n webhook.
Payload: { "query": "<student_question>", "timestamp": "<current_timestamp>" }
Do not hardcode the webhook URL. Store it in an environment variable
(e.g. VITE_N8N_WEBHOOK_URL).

RESPONSE HANDLING
Show "AI is thinking..." while waiting. Once the response arrives, display it in the
chat window, maintain conversation history for the session, auto-scroll to the latest
response, support Markdown and code blocks.

ERROR HANDLING
If the webhook fails, show "Something went wrong. Please try again." with a Retry button.

BOOKING SECTION
"Book a 1-on-1 Session" with a button labeled "Coming Soon" (placeholder for future
integration).

CONTACT SECTION
Email, Phone, LinkedIn, GitHub, YouTube (placeholder values).

TECH STACK
React, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Lucide Icons,
React Hook Form, Environment Variables, n8n Webhook.

CODE QUALITY
Reusable components, separated Hero / About / Skills / Services / Chat / Footer,
TypeScript interfaces, clean folder structure, business logic kept separate from UI.
```

One detail deserves a spotlight: the payload line.

```
{ "query": "<student_question>", "timestamp": "<current_timestamp>" }
```

We told Lovable the EXACT shape of data to send. In a minute you'll see n8n receive exactly this shape on the other end. That's not luck; that's the point. **Specify the handshake in the prompt, and the frontend and backend fit together without guesswork later.**

Lovable turned this into a working page in minutes: hero, skills, services, and the chat box with its Ask AI button. One catch: clicking Ask AI did nothing useful. Beautiful doorbell, nobody home. Time to build the home.

## The journey of one question

Before touching n8n, burn this map in. Every frontend-to-AI product you'll ever build follows it:

![The five-step journey: a student types a question and clicks Ask AI, the page sends a POST with the query and timestamp to the n8n webhook URL, the webhook trigger in n8n wakes up and passes the data down the workflow, an AI Agent node reads the question and generates a reply in a later session, and the answer flows back to the chat window on the page.](/assets/day3/question-journey.png)

Student asks → POST to the doorbell → n8n wakes up → a node processes it → answer flows back. Five steps. (There's a future extension we sketched too: pipe the same doubts into Telegram so the teacher can reply from their phone. Same workflow, one more node. That's the n8n way of growing.)

## What is a webhook?

Day 2's API was the waiter: YOU go and ask, on YOUR schedule. Want fresh data? Ask again.

A **webhook flips the direction.** You hand out your doorbell's address, and the OTHER side rings it the instant something happens. Your system doesn't check, doesn't poll, doesn't refresh. It sleeps until the bell rings, then reacts immediately.

![Left side: an API call, where your app asks the API on your schedule, like Day 2's catalog fetching sheet data on every page-open. Right side: a webhook, where the event rings your doorbell URL the moment it happens and your system wakes up instantly. Pull versus push.](/assets/day3/api-vs-webhook.png)

In our project: the Lovable page rings n8n's doorbell every time a student clicks Ask AI, by POSTing the question to a specific webhook URL. n8n never asks "any questions yet?" It just wakes up when one arrives.

> **API call**: you ask for something, on your schedule. **Webhook**: someone notifies you the instant something happens, on their schedule. Pull vs push. That one line is interview gold.

## GET vs POST: which verb, and why

You met REST's four words in Day 2. Today two of them went to work, so let's pin them down:

- **GET**: fetch data that already exists. Loading a webpage. Day 2's catalog pulling products from the sheet.
- **POST**: SEND data for the server to receive, store, or process. Today's Ask AI button handing over the student's question.

The memory trick: **GET is asking the librarian for a book that already exists. POST is handing the librarian a new form to file.** You're giving something, not just asking.

Our button uses POST because a student's question is new data going IN, not old data coming out.

## Building the doorbell in n8n

Inside n8n, the whole thing starts with one node:

1. Create a new workflow, add a **Webhook node** as the first (trigger) node. This node IS the doorbell; it generates the actual URL.
2. n8n gives you a **Test URL** while you're building and debugging (a production URL comes later, when the workflow goes live).
3. Copy that test URL.
4. Paste it into the Lovable project's environment variable: `VITE_N8N_WEBHOOK_URL`. Exactly what our prompt planned for.

Now the frontend knows which doorbell to ring, and every submitted question physically arrives inside the workflow.

✅ Checkpoint: add a Webhook node in n8n, copy its test URL, and send it some data with Postman (or paste the URL in a browser for a simple GET). Watch the workflow catch your data live, in the node's output panel.

😵 Nothing arriving? Two classics: the workflow isn't in "listening" mode (hit Execute/Listen for test events first), or you copied the production URL instead of the Test URL. Check both.

## Practice round: email the teacher

The AI Agent node comes in the next session. Wiring it in first would be learning to swim in the deep end, so we practiced n8n's core mechanic with a simpler, genuinely useful node: **Gmail**.

The mini-product: every time a student submits a doubt, the teacher gets an email with the question. No AI, still valuable, and a perfect rehearsal.

## The one skill that IS n8n

Here's the key hands-on moment of the day. Every node in n8n produces **structured output** (our Webhook node outputs the query and the timestamp). The next node can reach back and grab any piece of that output for its own fields.

We did NOT type the student's question into the Gmail body. We **dragged** the `query` field from the Webhook node's output panel straight into the Gmail node's message body:

![The n8n drag-and-drop: the Webhook node's output panel shows query and timestamp fields; the query field is dragged into the Gmail node's message body, which then reads New doubt followed by the live reference. Whatever question actually arrives is what gets emailed, nothing hardcoded.](/assets/day3/n8n-drag-drop.png)

n8n wires up the reference automatically (you'll see it write something like `{{ $json.query }}`). From then on, whatever question ACTUALLY arrives at the webhook, in real time, is what lands in the email. Nothing hardcoded. Nothing manual.

**This is the single most important mechanical skill in n8n**: nodes pass data forward, and you build workflows by mapping fields from one node's output into the next node's input. Visually. By dragging. Every workflow you'll ever build in this bootcamp is this move, repeated.

✅ Checkpoint: build a 2-node workflow: Webhook trigger + any second node (Gmail, Telegram, even a simple Set node). Send test data to the webhook, then drag one field from its output into the second node's input. Run it and confirm the live value flows through.

😵 Dragged field showing as plain text instead of a purple/highlighted reference? You pasted instead of dragging. Delete it and drag the field from the INPUT panel on the left side of the node editor.

## Lock it in

```flashcards
Webhook :: A doorbell URL you hand out. The other system rings it the instant something happens, and your workflow wakes up. Push, not pull: no checking, no polling. :: the doorbell
API call vs webhook :: API call: YOU ask, on YOUR schedule (Day 2's catalog fetching products). Webhook: THEY notify you the instant it happens (Ask AI ringing n8n). Pull vs push. :: who moves first
POST :: Sends data TO a server to receive, store, or process. The Ask AI button POSTs the question. GET fetches what exists; POST hands over something new. :: the librarian gets a new form
Payload :: The exact shape of data the frontend sends: { "query": ..., "timestamp": ... }. Specify it in the build prompt and both sides fit without guesswork. :: the handshake, pre-agreed
Test URL + env variable :: n8n's practice doorbell while you build. It goes in VITE_N8N_WEBHOOK_URL, never hardcoded, so swapping test for production touches zero code. :: config lives in variables
Drag-drop mapping :: n8n's core mechanic: drag a field from one node's output into the next node's input. n8n writes the reference; live data flows through. This move IS n8n. :: 80% of every workflow
```

## What to carry forward

- A webhook is the reverse of an API call: a doorbell that wakes your workflow the instant something happens, instead of you going to ask.
- POST sends data in (the student's question); GET fetches data out (Day 2's products).
- The Test URL goes into an environment variable in the frontend. Never hardcode it.
- Drag a field from one node's output into the next node's input: that single move is how everything in n8n gets built.
- Next session: the Gmail node steps aside, a real **AI Agent node** takes its place, and the answer flows all the way back to the student's chat window.
