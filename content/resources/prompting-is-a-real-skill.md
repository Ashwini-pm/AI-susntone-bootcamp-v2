---
title: "Prompting Is a Real Skill"
category: "Day 1 · AI Foundations"
module: "Day 1: AI Foundations"
readTime: "20 min read"
order: 2
summary: "Same model, same question, wildly different answers. The gap is your prompt. RCTF plus three techniques, with every exact prompt from class ready to copy."
video: "https://youtu.be/mbBdQfpaCws"
quiz:
  - q: "You need to classify incoming leads as Hot / Warm / Cold using YOUR company's definitions (a lead asking for price is Hot for you, even if it sounds casual). Which technique fits best?"
    options:
      - "Zero-shot: just describe the three labels"
      - "Few-shot: show 3-4 example messages with their correct labels"
      - "Chain-of-thought: ask it to think step by step"
    answer: 1
    explanation: "Your definitions are business-specific rules. Explaining them in words is fragile; showing them as input → output examples is exactly what few-shot is for."
  - q: "A farmer asks which of two crops earns more per acre, given prices and yields. Which technique gives the most reliable answer?"
    options:
      - "Zero-shot, it's a simple question"
      - "Few-shot, show examples of other crop comparisons"
      - "Chain-of-thought: force it to calculate yield, then revenue, then compare"
    answer: 2
    explanation: "This is multi-step math and comparison. Chain-of-thought makes the model build the answer progressively, and you can read the steps to catch a slip."
  - q: "Your prompt was 'make a diet plan' and the output was generic garbage. Per RCTF, what was missing?"
    options:
      - "Role, Context, and Format: it had only a Task"
      - "Nothing, the model was just having a bad day"
      - "A longer Task description"
      - "Chain-of-thought phrasing"
    answer: 0
    explanation: "'Make a diet plan' is a bare Task. No Role (whose expertise?), no Context (whose body, budget, constraints?), no Format (table? list?). The model filled every gap with averages, which is why it read generic."
  - q: "In class we asked ChatGPT: 'I'm using suno.ai to generate this song. Give me values for style?' What technique does this demonstrate?"
    options:
      - "Chain-of-thought prompting"
      - "Adapting your prompt to the next tool in your pipeline"
      - "Few-shot prompting"
      - "Zero-shot classification"
    answer: 1
    explanation: "We didn't stop at the first output. Suno needs a separate 'style' input, so we asked the LLM to produce exactly what the next tool needs. Chaining tools like this is a builder habit."
  - q: "Which of these belong in the Context part of an RCTF prompt for a diet plan?"
    options:
      - "Allergic to almonds"
      - "Act like an expert dietician"
      - "Budget: ₹1500 per month"
      - "Give me a table format"
    answer: [0, 2]
    multi: true
    explanation: "Allergies and budget are background constraints, that's Context. 'Act like a dietician' is Role, and 'table format' is Format."
  - q: "Your roommate writes a beautiful, detailed 30-line prompt... and then pastes a fresh version of it with every single message. By message 15, the AI's output is getting worse, not better. What's happening?"
    options:
      - "The AI is running out of electricity for long prompts"
      - "He needs a paid plan for prompts that long"
      - "Each giant prompt keeps rewriting who the AI is, so it keeps 'becoming someone new' while the window fills with repeated essays"
      - "Nothing is wrong, more detail always means better output"
    answer: 2
    explanation: "One master prompt sets the world, short prompts shape it. Re-pasting the world every message resets the AI's personality again and again, and burns the context window doing it."
---

In class we ran a vague prompt and a structured prompt side by side. Same model, same topic. One output was generic mush. The other was something you could actually use.

That gap is not luck, and it's not the model being moody. Remember the last resource: the model rolls weighted dice for every word. **Your prompt is what loads the dice.** This resource gives you the loading technique.

## Why "just ask it" fails

A human colleague who doesn't understand your request asks you questions. An LLM can't. Whatever you leave out of the prompt, the model fills with a guess, and the guess is always the most AVERAGE thing on the internet. Vague in, average out.

So prompting is not typing a question into a box. It's handing the model everything it needs to produce exactly the output in your head, in one shot.

## RCTF: your baseline for every prompt

Four elements. Every serious prompt has all four:

![RCTF as four cards: Role sets who the model should be, Context carries every constraint like vegetarian and budget, Task states the exact job, Format defines the output shape like a fridge-ready table.](/assets/day1/rctf.png)

- **Role**: who should the model act as? Sets expertise and voice.
- **Context**: everything it needs to know. Constraints, background, specifics.
- **Task**: the exact job, one clear instruction.
- **Format**: the shape of the answer. Table, list, JSON, 3 bullet points.

This is the exact prompt from class. Run it yourself:

```
Role: Act like a dietician who is an expert in customizing diets as per client requirements and goals.

Context: Current weight: 80 kgs, Target weight: 90 kgs, Height: 6 ft, Vegetarian, allergic to almonds, Age: 29 years, Gender: Male, Duration: 6 months, Budget: 1500 per month, Exercise can be done in 7-9 AM only.

Task: Generate a diet plan.

Format: Table format which I can stick on my refrigerator (days vs time).
```

✅ Checkpoint: your output is a day-by-time table, has zero almonds in it, fits the ₹1500 budget, and puts exercise in the 7-9 AM slot only.

😵 Got something generic instead? Check your Context line. That's where all the personalization lives. Swap in YOUR weight, budget, and restrictions and run it again, then compare with a friend's output. Same prompt skeleton, completely personal results.

## Three techniques on top of RCTF

RCTF is the hygiene, it's always on. On top of it sit three named techniques, and each one solves a different problem. Interviewers love asking about these three, so learn them by name.

![Three technique cards: zero-shot means just ask with no examples and works for common obvious tasks; few-shot means show 2 to 4 examples first and works for your own categories and edge cases; chain-of-thought means ask it to think step by step and works for logic and multi-step decisions.](/assets/day1/technique-chooser.png)

### Zero-shot: just ask

No examples, only a clear instruction. The model runs purely on training. Fastest option, and it works when the task is common and obvious:

```
Classify this customer message as Urgent or Not Urgent:
"My clinic appointment app crashed and I need to see the doctor in an hour."
```

Where it breaks: any rule, tone, or edge case that YOUR use-case cares about and the internet doesn't know.

### Few-shot: show, don't tell

Give 2-4 examples of input → output, then the real case. You're not explaining the rule, you're showing the pattern:

```
Classify the urgency of these messages:

Message: "Can I reschedule next week's appointment?"
Urgency: Low

Message: "I've had chest pain since morning, can I come in now?"
Urgency: High

Message: "Do you have parking at the clinic?"
Urgency: Low

Message: "My prescription refill is 2 days late and I'm out of medication."
Urgency: ?
```

Run it. The model says High, and notice it's not keyword-matching "chest pain". It picked up the underlying pattern (medical + time-sensitive = High) and applied it to a message it never saw.

This is how you encode YOUR business logic: your categories, your tone, your edge cases. For anything client-facing, this is the single most practical technique you own.

One rule: your examples must cover **contrast**. Three similar examples teach nothing. Remember the Teachable Machine lesson: models are only as good as their examples.

### Chain-of-thought: force the reasoning

For logic, comparison, or multi-step decisions, tell the model to reason BEFORE answering. Trigger phrases: "think step by step" or "show your reasoning before answering."

```
A farmer has 3 acres of wheat and 2 acres of rice. Wheat sells at ₹2000/quintal and yields 18 quintals/acre. Rice sells at ₹1800/quintal and yields 22 quintals/acre. Which crop is more profitable per acre?

Think step by step: first calculate yield per acre for each crop, then revenue per acre, then compare.
```

Two wins here. Accuracy: models are measurably better at multi-step tasks when they build the answer progressively instead of jumping to a guess. And auditability: you can READ the reasoning and catch a mistake. A one-line answer gives you nothing to check.

**Choosing in one line:** common task + speed → zero-shot. Your own rules and edge cases → few-shot. Reasoning, comparison, calculations → chain-of-thought. RCTF under all three, always.

## The big myth about prompting

Now that you have RCTF, here's the trap waiting for you: thinking every prompt must be a big, detailed essay. Role, context, task, format, examples. Every. Single. Time.

That's wrong, and here's why: every giant prompt re-describes who the AI should be and what it should care about. Do that again and again in one conversation and you keep rewriting the AI's personality, message after message. The AI keeps "becoming someone new", and the output turns to garbage.

Remember from the last resource: the whole chat gets re-sent every time. Fifteen copies of your 30-line masterpiece are riding along with message 16, eating the context window alive.

## The two types of prompts

```flashcards-grid
Master prompt :: Your one single source of truth. Written ONCE at the start: full RCTF, the guidelines, the examples, everything the AI must hold onto for this task. :: write it once, save it
Short prompts :: Everything after. Small, surgical tweaks to the output: change this, fix that, try it another way. They ride on top of the master prompt's context. :: tweak, don't re-explain
```

Your diet-plan prompt from above? That's a master prompt. The full RCTF treatment, written once. And the messages that follow it look like this:

```
swap Thursday's dinner, I hate lauki
```

```
make the weekend meals cheaper
```

No role, no context, no format. They don't need it: the master prompt already set the world, and the whole conversation rides on it.

Here's the part everyone gets wrong: **neither type works alone.** Only short prompts and the AI never knew what you wanted. Only master prompts, repeated, and you get the personality-rewriting mess from above. The skill is the hybrid: one master prompt to set the world, short prompts to shape it.

The day-to-day rules that fall out of this:

1. **Start every task with a master prompt.** Full RCTF, written once, properly. Save your good ones, you'll reuse them.
2. **After that, short prompts only.** Tweak, redirect, fix. Don't re-paste the world.
3. **New task, new conversation.** Don't drag a 200-message diet-plan chat into your capstone work.
4. **When the AI starts forgetting, don't fight it.** Fresh chat, master prompt in, back to full memory in two minutes.
5. **Stay specific.** The AI answers your words, not your mind.

## The builder move: chain your tools

The last two demos from class weren't about songs or infographics. They were about a pattern you'll reuse in every project: **LLM produces structured content → specialized tool turns it into the final artifact.**

### Demo: a full song with ChatGPT + Suno

Step 1, lyrics from ChatGPT with RCTF:

```
Act like an expert songwriter/lyricist who has produced globally acclaimed songs which are popular across all age groups. You have won many awards as well.

Context: Energetic vibe, Hindi lyrics (English words), Male voice, Small song (1-2 verses/chorus), Song on engineering life (masti, studies before one night, friendships, memories, focus on placements).

Task: Generate a song.
```

Step 2, and this is the technique worth stealing, we did NOT just copy the lyrics and move on. Suno needs a separate "style" input (genre, mood, instrumentation). So we asked:

```
I'm using suno.ai to generate this song. Give me values for style?
```

We adapted the prompt to the NEXT tool in the pipeline. The LLM knows what Suno needs; make it do that translation for you.

1. Generate lyrics on a topic you actually care about (hometown, hostel life, your group)
2. Ask for Suno style values with the follow-up prompt
3. Paste lyrics + style into [suno.ai](https://suno.ai)

✅ Checkpoint: a fully produced song with vocals, in under 2 minutes. Send it to the group chat and watch it derail everyone's evening.

### Demo: an infographic with Napkin

Same pattern, third time: take any well-structured text (a concept summary, a comparison, a process with steps) and paste it into [napkin.ai](https://napkin.ai).

✅ Checkpoint: Napkin auto-suggests a visual layout (flowchart, comparison grid, timeline) based on your text's structure.

😵 Ugly or confused visual? Your input text was unstructured. Clean structure in, clean visual out. It's RCTF's Format discipline showing up in a different costume.

> Once is a demo, twice is a coincidence, three times is a pattern: structure your input well, get a dramatically better output. The tools will keep changing. This pattern won't.

## Lock it in

```flashcards
RCTF :: Role (who the model acts as) + Context (everything it must know) + Task (the exact job) + Format (the output's shape). The four things every serious prompt carries. :: baseline of every prompt
Zero-shot :: Just ask, no examples. Fastest option. Works for common, obvious tasks; breaks on your own rules and edge cases. :: just ask
Few-shot :: Show 2-4 input → output examples, then the real case. Encodes YOUR rules and edge cases. Examples must cover contrast, not clones. :: show, don't tell
Chain-of-thought :: "Think step by step." Forces reasoning before the answer. Use for logic, comparison, multi-step decisions. Bonus: you can read and audit the steps. :: make it reason
Master prompt :: The one prompt that sets the world: full RCTF, guidelines, examples. Written once at the start of a task, saved for reuse. :: your single source of truth
Short prompts :: The small tweaks that ride on the master prompt's context: change this, fix that. Never re-explain the world in them. :: surgical, not essays
```

## Your task before the next session

Take your capstone problem statement and write all three prompts for it:

1. A **zero-shot** classifier (e.g. classify a customer message as Hot Lead / Warm Lead / Cold Lead). Test it on an ambiguous message and watch where it wobbles.
2. A **few-shot** version with 3 contrasting examples. Test it on a 4th message you invent.
3. A **chain-of-thought** prompt for one real decision in your capstone (e.g. "should this patient come in today or book next week?").

✅ Checkpoint: all three prompts saved, tested, and the few-shot version visibly beats the zero-shot one on your ambiguous case.

Bring these to the next session. We build directly on them.
