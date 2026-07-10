---
title: "How LLMs Actually Work"
category: "Day 1 · AI Foundations"
module: "Day 1: AI Foundations"
readTime: "15 min read"
order: 1
summary: "You trained an AI on three sounds in class. Then we opened up ChatGPT's skull. This is everything under the hood, minus the math."
video: "https://youtu.be/mbBdQfpaCws"
quiz:
  - q: "You give ChatGPT the exact same prompt twice and get two different answers. What's going on?"
    options:
      - "The server is overloaded, so quality dropped"
      - "The model picks from a probability distribution, so it can land on different words each time"
      - "Someone changed the model between your two messages"
      - "Your internet connection corrupted the prompt"
    answer: 1
    explanation: "The model outputs probabilities for every possible next token and samples from them. Same input, different sample, different answer. Both can be perfectly reasonable."
  - q: "Your chat with an AI is 60 messages long. It suddenly 'forgets' the budget you mentioned at the start and invents a new one. Why?"
    options:
      - "The model got bored of the conversation"
      - "The app deleted your account data"
      - "The conversation exceeded the context window, so early messages were cut or it started hallucinating"
      - "Long chats switch you to a weaker model"
    answer: 2
    explanation: "The whole chat gets re-sent with every message. Cross the context window limit and the model either loses the early messages or fills the gap with made-up 'memories'."
  - q: "Which of these is the model actually doing when it answers you?"
    options:
      - "Searching the internet for your answer"
      - "Remembering your previous chats from its own memory"
      - "Predicting the next token, one at a time, using probabilities"
      - "Running your text through a fixed if-else rulebook"
    answer: 2
    explanation: "No live search, no built-in memory, no rulebook. It predicts the next token again and again until the answer is done. Everything else is the app around it."
  - q: "Which of these were true about AI BEFORE the 2017 Transformer paper?"
    options:
      - "Models were mostly narrow: one task, one fixed set of labels"
      - "Models could already write essays and code on demand"
      - "A sound classifier could also generate a song if you asked nicely"
      - "Models needed labeled examples to learn a task"
    answer: [0, 3]
    multi: true
    explanation: "Pre-2017 AI was the Teachable Machine world: narrow classifiers trained on labeled data. Generating essays, code, and songs is what transformers unlocked."
---

In class, you watched a model learn to tell a laugh from a hoot from a clap, live, in under a minute. Then you watched ChatGPT write a full song. Those two things feel like the same species. They are not. This resource is the missing story between them.

Master this page and something changes: AI stops being magic and starts being a machine you can predict. And a machine you can predict is a machine you can drive.

## Train your own AI right now (5 minutes)

Before any theory, get your hands dirty. Google's Teachable Machine lets you train a real model in the browser, free, no login.

1. Open [teachablemachine.withgoogle.com](https://teachablemachine.withgoogle.com) and click **Get Started**
2. Pick **Audio Project** (or Image, your call)
3. Make 3 classes: snap, clap, whistle (or any 3 sounds you can repeat)
4. Record ~8 samples for each class
5. Hit **Train Model**, then test it live with your mic

✅ Checkpoint: the bars on the right jump to the correct class when you make each sound.

😵 Model confusing two sounds? That's the lesson, not a bug. Record more samples with more variety. Models are only as good as their examples. Remember this line, it comes back in the prompting resource.

Now notice what this model CAN'T do. Ask it the time. Ask it to write a poem. It has one job: take a sound, pick a label. That's **classification**, and until a few years ago, that was basically all of AI: narrow systems, trained on labeled examples, doing one job each.

## Then 2017 happened

One research paper from Google flipped the whole field: **"Attention Is All You Need."** It introduced the **Transformer**, the architecture inside every LLM you use today. ChatGPT, Claude, Gemini, Suno, all of them.

![Before 2017: narrow classifiers that take one input and pick from fixed labels, like the Teachable Machine sound demo. After 2017: the transformer takes a prompt and generates new text, code, images, and songs. The 2017 paper Attention Is All You Need sits in the middle as the turning point.](/assets/day1/before-after-2017.png)

Before: models that **label** things. After: models that **create** things. That jump has a name, **generative AI**, and it is less than 10 years old. Most of you were in school when this paper dropped.

## What happens when you hit send

Here's the entire journey of your prompt, in five stops. No math, just the flow. This is the one diagram worth memorizing from today:

![The five-stop pipeline: your sentence as plain text, then tokenization into word-pieces, then embeddings where each token becomes a vector of numbers, then the transformer black box, then a probability score for every token in the vocabulary for what comes next.](/assets/day1/hit-send-pipeline.png)

In words:

1. **Your sentence** goes in as plain text. The model can't actually read words.
2. **Tokenization** chops it into tokens: word-pieces, not full words. "Mumbai" might become "Mum" + "bai".
3. **Embedding** turns each token into a long list of numbers (a vector) that captures its meaning. Now it's math the model can work with.
4. **The black box**: the transformer itself, attention and layers of computation. Genuinely complex, and here's the liberating part: you do not need the internals to use these tools brilliantly. Same way you drive a car without knowing the engine's firing order.
5. **Output**: a probability score for EVERY token the model knows, answering one question: "what comes next?" Then it picks one, adds it to the text, and repeats. One token at a time, until your essay is done.

> Sentence → tokens → embeddings → black box → probabilities. That's an LLM. Everything else is decoration.

## Why the same prompt gives different answers

Stop 5 is the sneaky one. The model doesn't produce THE answer. It produces a probability for every possible next token, then **samples** from those probabilities. Like a weighted dice roll, weighted heavily toward good options, but still a roll.

Send the same prompt twice, the dice land differently, you get two different (both reasonable) answers.

This is why LLMs are called **probabilistic**, not deterministic. And it has a practical rule attached:

> Never build anything assuming the model will say the same thing twice. If you need consistency, you engineer for it with better prompts. That's the next resource.

## The model remembers nothing

Here's the fact that surprises people the most: **an LLM has zero memory.** It does not remember your last message, let alone your last conversation.

Feels wrong, right? ChatGPT clearly remembers what you said 10 messages ago. Here's the trick:

![Left: what you think happens, only your new message goes to the model. Middle: what actually happens, the app re-sends the entire chat history with every single message. Right: when the chat exceeds the context window, old messages get cut or the model hallucinates; the fix is one focused chat per task.](/assets/day1/context-window.png)

Every time you hit send, the app (ChatGPT, Claude) secretly bundles up the ENTIRE conversation and sends it all over again. The "memory" lives in the app, not the model. The model reads the whole chat from scratch, every single time, like an actor handed the full script before every line.

And that bundle has a size limit: the **context window**. Cross it and one of two things happens:

- Early messages get **truncated**: silently cut. The model genuinely no longer has them.
- The model **hallucinates**: it's lost the thread, so it confidently fills gaps with made-up details.

Practical rules that fall straight out of this:

- One focused chat per task. New task, new chat.
- Don't expect perfect recall of something you said 40 messages ago.
- If a long chat starts acting weird, it's not moody. It's drowning. Start fresh and paste in only what matters.

## Lock it in

Six ideas carried today's whole session. Tap each card to flip it:

```flashcards
Classification :: Take an input, pick from a fixed set of labels. Laugh / hoot / clap. What most AI was before 2017: one job, done well, nothing else. :: pre-2017 AI in one word
Transformer :: The 2017 architecture from "Attention Is All You Need" that powers every modern LLM: ChatGPT, Claude, Gemini, all of it. :: the 2017 breakthrough
Token :: A word-piece, the unit models actually read. "Mumbai" might be "Mum" + "bai". You pay for AI by the token too. :: what models read
Embedding :: A token converted into a long list of numbers (a vector) that captures its meaning, so the model can do math on language. :: words become numbers
Probabilistic :: The model scores every possible next token and rolls weighted dice. Same prompt twice, different answers, both fine. :: why answers vary
Context window :: The size limit on how much text a model can take in at once. Cross it and it forgets or hallucinates. The model itself remembers NOTHING between messages. :: the memory limit
```

## What to carry forward

- AI before 2017 = narrow classifiers. Your Teachable Machine demo is a time machine to that era.
- One paper ("Attention Is All You Need") created every generative tool you'll use in this bootcamp.
- The pipeline: sentence → tokens → embeddings → black box → probabilities. The model predicts one token at a time. That's it.
- Probabilistic means: never expect the same answer twice.
- No memory + context window means: focused chats, fresh starts, don't trust 40-message recall.

Next resource: if the model is a dice roll, prompting is how you load the dice. That's where RCTF comes in.
