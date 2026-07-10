---
title: "From Client Brief to Working App"
category: "Day 2 · Build with AI"
module: "Day 2: Build with AI"
readTime: "20 min read"
order: 1
summary: "A real Instagram jewellery brand, a one-paragraph brief, and one hour spent on a prompt. Then Lovable turned it into a working app in minutes."
video: "https://youtu.be/zkCHDeo1SWI"
quiz:
  - q: "We spent almost an hour on the prompt before building anything. Why was that the right call?"
    options:
      - "Lovable charges per prompt, so we wanted only one"
      - "Quality of input = quality of output; a vague prompt would've produced a generic catalog needing hours of fixes"
      - "The client demanded a one-hour meeting"
      - "It wasn't the right call, we should have started building immediately"
    answer: 1
    explanation: "In AI-assisted building, the prompt IS the engineering work. The hour spent specifying exactly what we wanted is why the first generated output was already close to the real thing."
  - q: "What is meta-prompting, as we used it in class?"
    options:
      - "Writing a prompt about prompts"
      - "Using two AI tools at the same time"
      - "Asking the AI to ask YOU clarifying questions before it generates the final output"
      - "Copying a prompt template from the internet"
    answer: 2
    explanation: "We gave ChatGPT the raw brief, told it to act as a prompting expert, and explicitly asked it to interview us first. It surfaced questions we'd have missed, then wrote the final build prompt."
  - q: "The client's team needs to add products and change prices WITHOUT a developer. How does our build handle that?"
    options:
      - "They message the developer on WhatsApp for every change"
      - "They edit a Google Sheet; the catalog pulls fresh data from it on every page-open"
      - "They re-run the Lovable prompt every time"
      - "They can't; catalogs always need developers"
    answer: 1
    explanation: "The sheet IS the admin panel. Add a row, flip Active to YES, change a price: the next page-load shows it. No code, no redeploy."
  - q: "Look at the build prompt's structure. Which Day 1 idea is doing the heavy lifting underneath it?"
    options:
      - "Chain-of-thought prompting"
      - "RCTF, with a massively expanded Context because a real client has far more constraints than a diet plan"
      - "Zero-shot prompting"
      - "The context window"
    answer: 1
    explanation: "Role (senior engineer + designer), Context (brand, sheet columns, style), Task (every build instruction), Format (grid columns, card layout, modal behavior). Same skeleton as the diet plan, scaled up."
  - q: "Which parts of our catalog prompt count as Format instructions?"
    options:
      - "Desktop: 4 columns, Tablet: 2, Mobile: 1"
      - "You are a senior Full Stack Engineer"
      - "Modal closes via X, ESC, or clicking outside"
      - "Company: Gautam's Bridal Collections"
    answer: [0, 2]
    multi: true
    explanation: "Grid columns and modal behavior define the SHAPE of the output: that's Format. The engineer line is Role, and the company name is Context."
---

Day 1 gave you the theory: LLMs predict tokens, prompts load the dice, RCTF structures the ask. Today you watch all of it earn money in the real world. One real client, one real build, end to end.

## The client

**Gautam's Bridal Collections**: a premium artificial jewellery brand. Moissanite earrings, Kashmiri earrings, necklace sets, chokers, hathphool, mangtika, the full bridal spread. Great products, real customers, and their entire "website" is... an Instagram page and a WhatsApp number.

This is not a rare story. Thousands of Indian brands run exactly like this right now: beautiful products, zero digital storefront. Which makes it exactly the kind of gap YOU can fill with AI-assisted building, fast and affordably. That's why we built for a real client instead of a toy example.

The brief, in one paragraph: build a simple, elegant product catalog, backed by a Google Sheet, so the client's team can add products, edit prices, mark things out of stock, and apply discounts **just by editing a spreadsheet**. No code. No developer for day-to-day updates.

![The full build in five stops: the client with a one-paragraph brief, the hour spent engineering the prompt with meta-prompting, Lovable generating a real React app in minutes, the styled live catalog, and the Google Sheet the client's team edits.](/assets/day2/client-build-flow.png)

## The hour that mattered most

Here's the part to sit with: **we spent close to an hour writing the prompt, before building anything.** Not because we're slow. Because that hour is the highest-leverage hour in the entire project.

Day 1's rule, remember: quality of input = quality of output. A rushed prompt here means a generic, half-working catalog, followed by hours of fixes. An hour of precision up front means the FIRST generated app is already close to done. In AI-assisted development, prompt-writing is not the paperwork before the work. **It is the work.**

## Meta-prompting: make the AI interview you

And we didn't even write that prompt ourselves. We used a technique worth knowing by name.

![Meta-prompting in four steps: start with the raw client brief in plain language, add the magic line asking ChatGPT to ask clarifying questions before generating, answer the questions it surfaces, and receive the final production-grade build prompt.](/assets/day2/meta-prompting.png)

The problem: a build tool like Lovable needs technical details (data columns, layout behavior, tech stack) that you don't know you're supposed to specify. But a well-prompted LLM knows exactly what's missing.

So instead of writing the final prompt in one shot:

1. Open ChatGPT, tell it to **act as a prompting expert** (Role, always Role)
2. Paste the raw client requirement in plain language
3. Add the magic line: **"Ask me clarifying questions before you generate this."**
4. Answer its questions
5. Let it write the final build prompt

ChatGPT came back asking things we hadn't thought to specify. We answered, and only then did it produce the prompt below.

✅ Checkpoint: try this today on anything non-trivial. Add "Ask me clarifying questions before you generate this" to a prompt and count how many questions you couldn't have predicted.

😵 Model didn't ask anything and just generated? Make the instruction stronger: "Do NOT generate the output yet. First ask me every clarifying question you need, one list, then wait."

## The actual prompt

This is the real, final prompt we pasted into Lovable. Read it slowly. Notice how far it is from "make me a jewellery website":

```
ROLE
You are a senior Full Stack Engineer and UI/UX Designer specializing in premium,
mobile-first product catalog applications. Build a clean, scalable, production-ready
jewelry catalog connected to a Google Sheet backend. Do not use dummy data.

PROJECT
Company: Gautam's Bridal Collections
Tagline: Premium Artificial Jewellery

OBJECTIVE
Build a lightweight, responsive product catalog (not a full e-commerce website) where
customers can browse, search, filter, view product details, and add items to a local cart.

BRAND STYLE
- Mobile-first responsive design.
- Elegant, premium bridal boutique aesthetic.
- Soft cream background, white cards, peach/rose-gold accents, dark brown text.
- Rounded corners (16-20px), subtle shadows, smooth animations.

DATA SOURCE
Google Sheets. Display ONLY rows where Active = YES.

GOOGLE SHEET COLUMNS
Code, Product name, Category, Tag, Price, Stock, Image URL 1, Image URL 2, Image URL 3,
Description, Active, Discount, Discounted price

HOME PAGE
- Header with logo placeholder, brand name, subtitle, cart icon with item count.

SEARCH
- Instant search with ~300ms debounce, across Product Name, Category and Product Code,
  case-insensitive.

FEATURED SECTIONS
Three horizontal carousels (only if products exist): HOT Products, NEW Arrivals,
SALE Products.

CATEGORY FILTERS
Generated dynamically from Google Sheets, shown as horizontally scrollable pill buttons,
including "All".

PRODUCT GRID
Desktop: 4 columns · Tablet: 2 columns · Mobile: 1 column

PRODUCT CARD
Image, name, discount badge, strikethrough price, discounted price, Add to Cart button,
whole card clickable, hover/lift animation, "Out of Stock" and "Only X left" states.

PRODUCT DETAILS MODAL
Opens on card click: image gallery with thumbnails (zoomable), product name, code,
category, description, price, discount, discounted price, stock, Add to Cart.
Closes via X, ESC, or clicking outside.

CART
Frontend only, persisted in Local Storage. Increase/decrease quantity, remove items,
show total. Toast on add, without interrupting browsing.

SORTING
Price Low→High, Price High→Low, Highest Discount, A-Z.

IMAGE HANDLING
Lazy loading, skeleton placeholders, fallback image on failure, smooth fade-in.

TECH STACK
React + TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Google Sheets API,
Local Storage.

ARCHITECTURE
Modular and future-ready for WhatsApp enquiry, Wishlist, Authentication, Razorpay,
Inventory, Orders, Admin panel.
```

Now squint at it. See the skeleton?

- **Role**: senior Full Stack Engineer + UI/UX Designer
- **Context**: the brand, the sheet columns, the style, the tech stack
- **Task**: every section is a build instruction
- **Format**: exact grid columns, card layout, modal behavior

This is **RCTF at production scale**. The same four elements as Day 1's diet plan. A real client just has far more Context than a fridge table.

## Minutes later: a working app

We pasted the prompt into [lovable.dev](https://lovable.dev), an AI tool that turns a detailed prompt into an actual working web application. Real code underneath (React, TypeScript, Tailwind, exactly as we specified), not a mockup.

Within minutes: home page, search bar, category filters, product cards, all in the cream-and-rose-gold brand style. The first output was already close to the real thing, and that is the direct payoff of the prompt hour.

Try it yourself:

1. Sign up at [lovable.dev](https://lovable.dev) (free to start)
2. Take a business you know personally: your cousin's boutique, the campus canteen, your gym
3. Write a mini version of our prompt: just the ROLE, PROJECT, BRAND STYLE, and PRODUCT CARD sections
4. Paste and generate

✅ Checkpoint: a working styled app in minutes, and you can trace every visible feature back to a line in your prompt.

😵 Output looks generic? Your BRAND STYLE section is too thin. Name colors, corner radii, the mood ("premium bridal boutique"). Vague style in, template look out.

## One thread left hanging

The app looks right. But the products on screen need to come from the client's Google Sheet, live, every time someone opens the page. The team edits the sheet, the page shows the change, nobody calls a developer.

How does a webpage even talk to a spreadsheet? That connection has a name: an **API**. It's the next resource, and it's the concept that unlocks basically every app you've ever used.

## Lock it in

```flashcards
Meta-prompting :: Don't write the final prompt yourself. Give the AI the raw brief and say "ask me clarifying questions before you generate this." It interviews you, then writes a better prompt than you would have. :: make the AI interview you
The prompt hour :: The time spent engineering the prompt BEFORE building. Highest-leverage hour of the project: precision in, working app out. In AI-assisted building, the prompt IS the engineering. :: slowest step, biggest payoff
RCTF at scale :: A production build prompt is still Role + Context + Task + Format. Real clients just bring far more Context: brand, data columns, style, stack. :: Day 1's skeleton, grown up
Lovable :: An AI build tool: paste a detailed prompt, get a working web app with real code (React, TypeScript, Tailwind). Not a mockup. :: prompt in, app out
Sheet-as-backend :: The client's Google Sheet holds the products. Their team edits rows, the app reads them live. The spreadsheet IS the admin panel. :: no developer needed
The gap :: Thousands of Indian brands sell on Instagram with zero digital storefront. Small elegant catalogs like this one are a real, paid opportunity for AI-assisted builders. :: your market
```

## What to carry forward

- A great prompt is not typed in five minutes. The hour before you generate is the highest-leverage hour.
- "Ask me clarifying questions first" is a reusable move for ANY complex task, not just app builds.
- RCTF scales from a diet plan to a production build without changing shape.
- The client edits a spreadsheet; the app updates itself. The bridge making that possible is an API, next resource.
