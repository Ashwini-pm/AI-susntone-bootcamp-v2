# AI Builder Bootcamp — Product Spec (v0.2, pilot)

> Working doc. Captures what we've decided so far. Edit freely.
> **v0.2 change:** locked the architecture as a **static public site + Google Sheet + n8n**,
> no auth/DB. Nothing from v0.1 was deleted — the Home / progress / streak / Kanban ideas are
> all still here, but moved **under the hood** (computed in the Sheet + pushed via email/WhatsApp)
> or **deferred** to a future authenticated version. See the three-layer IA below.

## Platform
**Web app, desktop-first.** A responsive website designed for a laptop screen first
(students build software on laptops during the session). NOT a mobile app — no app store,
no native build. It should remain usable on a phone, but desktop is the design target.
Note: Stitch defaults to mobile UI — always prompt it for desktop/web layouts.

## North star
A student walks out of the bootcamp with **one real, shipped project they can talk about
in an interview.** Everything in the product serves that single outcome.

## Who & the hard constraint
- **Users:** ~**50** pre-final-year college students *(who don't yet know what's being sold —
  they follow the direction they're shown)* **and the instructor.** We build the experience
  for both.
- **Constraint:** we only have the student **~3 hrs/day, offline, during the session.**
  After that we cannot control where they go. The product must pull them forward on their own.
- **Everything happens offline / on real ground.** This product is the *digital scaffold* —
  the classroom, rewards, and community happen in real life.

## Guiding reality (why we build light)
- **Short lifespan.** The bootcamp runs **5 days to 2 weeks**, then nobody uses the site.
  Building permanent infrastructure (OAuth, DB, per-user app state) for a two-week shelf life
  is the wrong effort-to-output ratio.
- **Uncertain payoff.** We don't know how well the pilot lands, and the real execution layer is
  the **instructor + students** — humans we don't control. We can't build *for the outcome*;
  we can only build **the experience that makes a good outcome more likely.**
- **The product is the stage, not the performance.** Set it well — clear, motivating,
  low-friction — and let the instructor and students perform. So: **maximize enablement per
  unit of effort**, build it cheap enough that a flop costs a week, not a quarter.

## Two design principles (the philosophy)
1. **It unfurls.** Students don't pick a path. Each day the next piece *opens*, and the
   pieces assemble into their final project. **The curriculum IS the project, in fragments.**
   *(Pilot mechanism: a synchronized cohort moves together, so "unfurl" = content published
   on a date schedule, not per-user access control.)*
2. **Fair rebuttal, not policing.** We don't judge who's serious. The system is fair: do the
   work → unlock the next thing + earn the reward. Serious students pull ahead naturally;
   casual ones simply unlock less. No gatekeeping, just consequences.
   *(Pilot mechanism: "who did the work" is computed from form submissions in the Sheet.)*

## The core engine (one daily loop)
> **Today's unlock → ~15-min challenge → completing it earns a reward + the next
> puzzle-piece of the final project → which unlocks tomorrow's material.**

Rewards and "the next theme/piece" are the *same thing*: fuel + blueprint for the final
project, handed out one day at a time.

---

## Architecture (locked, pilot)
> **Static public site → Google Sheet (state) → n8n (engagement out).**
> No OAuth, no database, no in-app dashboard.

```
  ┌────────────────────┐     forms      ┌──────────────────┐    reads     ┌──────────────────┐
  │  STATIC PUBLIC SITE │ ─────────────▶ │  GOOGLE SHEET     │ ───────────▶ │  n8n             │
  │  landing + Day 1..N │  (Apps Script  │  state, 1 tab per │              │  streaks +       │
  │  + Help, .md blogs  │   doPost)      │  stage, email=key │              │  personalized    │
  │  + Google forms     │                │                   │              │  EMAIL + WhatsApp │
  └────────────────────┘                └──────────────────┘              └──────────────────┘
```

- **Client-facing = the static site** (content + forms). Built by us, deployed publicly.
- **State = one Google Sheet** (reuse the `ai-bootcamp` Apps Script `doPost` pattern). ~50 rows
  is a spreadsheet, not a database. Supabase/DB would be overkill.
- **Engagement = n8n** (external). Reads the Sheet, computes per-student streak/progress, and
  pushes **personalized email + WhatsApp** ("here's your streak", "what to say in interviews",
  marketing, nudges). The motivation layer lives in the inbox, not a logged-in screen.

### Why no OAuth (explicit)
Short lifespan + no login needed for content + personalization handled via email/WhatsApp.
OAuth is durable infra for a throwaway artifact. **Could become a leadership product decision**
if this turns into a recurring multi-cohort platform — at which point auth + in-app dashboards
earn their keep. Not for this pilot.

### Content pipeline
Author each day's content in **Notion → export to a `.md` file → drop it into the repo.**
A shared template/render script turns any `.md` into a styled blog page. Updating content =
swap the `.md`. The blog is never rebuilt; only the content file changes.

### Unlock / publishing
Synchronized cohort, so unlock = **publish on a date schedule** (not access control). Keep it
light: hand-deploy each morning, or a free scheduled rebuild (GitHub Actions / Vercel cron).
No Railway service needed.

### SEO
**Not a constraint.** Site goes live once; request re-index in Search Console if/when needed.
Pilot doubles as a marketing artifact, but we don't engineer around SEO.

### Identity & rewards
No login → identity = **the email each student types in the form, matched against the roster.**
The reward leaderboard is **computed from Sheet submissions** (email = join key). Rewards
(goodies, vouchers, etc.) and certificates are handled **offline**, only for verified roster
students.

### Forum (in-app community Q&A) — added after v0.2
We built an in-app forum (ask a question, reply, upvote/downvote, tags, Latest/Top/Unanswered,
expand/collapse). This **extends** (does not replace) the "Community = WhatsApp" decision in Layer 1 —
WhatsApp stays the live chat; the on-site forum is a persistent, searchable Q&A board.

Unlike the other forms (intake, daily, final), the forum needs **read + write shared state** — every
student must see everyone's posts, not just drop a submission. We considered three options:
- **A — Seeded FAQ + WhatsApp button (no backend).** Lowest effort; real Q&A stays on WhatsApp.
- **B — Persist via Google Sheet + Apps Script.** ✅ **CHOSEN for the pilot.** Site reads threads on
  load (`doGet` → JSON) and appends posts/replies (`doPost`). Reuses existing infra, no new vendor.
- **C — Real database (Vercel KV / Supabase).** Smoothest, but PRODUCT.md rules out a DB for the pilot.

**Decision: ship B for the pilot; upgrade to C is a leadership call** (if the forum proves valuable
and a durable, multi-cohort platform is wanted).

**Trade-offs we accept with B (Google Sheet as a forum store):**
- **Not real-time.** New threads/replies appear on page load/refresh, not instantly. No live updates.
- **Vote race condition ("upvote confusion").** A vote is read-count-then-write-count. If two students
  upvote the same post in the same moment, both read the old number and one write overwrites the
  other → a vote can be **lost or miscounted (last-write-wins)**. Low stakes at ~50 students, but real.
  (Mitigation if needed: append each vote as its own row and *sum* them, instead of overwriting a
  single count — trades a clean number for more rows.)
- **Anonymous = weak integrity.** No login, so we can't truly stop the same person voting twice or
  guarantee author identity. Votes are best-effort, not audited.
- **Apps Script limits.** One web app handles all reads/writes; everyone loading at once adds latency,
  and Google caps daily calls/runtime (fine at pilot scale, not for thousands).
- **Spam surface.** A public write endpoint invites junk; needs a light guard (honeypot field / simple
  shared token / basic rate-limit).
- **Moderation is manual.** Removing a bad post = editing the Sheet by hand (acceptable at this scale).

Upgrading to **C** later removes all of the above (atomic vote counters, real-time, auth, moderation
tools) at the cost of adding a database vendor.

**Forum identity — anonymous handle (decided).** The forum is anonymous / open, so it does **NOT** use
the `@sunstone.in` User ID. Instead:
- The first time a browser opens the forum, generate a random **anonymous browser ID** and save it in
  **localStorage** (survives refresh / tab-close / laptop restart; lost only on clearing site data,
  incognito, or a different browser/device).
- From that ID, deterministically **seed a fun handle** (adjective + animal, e.g. "Suicidal Squirrel")
  that stays the same for that browser.
- **Show it in-app** (e.g. a banner: *"You're posting as 🐿️ Suicidal Squirrel"*). Gives **consistent
  authorship** + a **soft double-vote guard** (the browser remembers which posts it already voted on).
- **Limits:** per-browser, not per-human (best-effort — matches the integrity trade-off above).
- **Decision: in-app only — the handle is NOT put in the welcome email** (that would require linking the
  handle to the real email and risks a device mismatch; not worth it).
- Forum rows store this **anonymous handle/ID as the author key** — kept separate from the registration
  User ID.

---

## Information architecture — three layers

### Layer 1 · CLIENT-FACING (we build this for the pilot)
| Page | What it is |
|------|------------|
| **Landing** | First page. Adapt the existing `ai-bootcamp` landing page. |
| **Day 0 — Explore** | One-time onboarding content hub. Sets the destination before the unfurl. (see below) |
| **Day 1 … Day N** | One interactive-blog page per day: syllabus + video + readable/interactive content, ending in a **Google form** (daily/LIP challenge and/or project submission, per instructor). Rendered from a `.md` file. |
| **Final submission (Day N)** | Student submits hosted **GitHub repo + video link** (Google form / Drive). |
| **Help** | Support/reference. Header link or its own page. |
| **Lectures** | Reference videos / session recordings (if available) — may live inside day pages. |
| **Community** | Links to the WhatsApp group + cohort/instructors/organizers. Seed with team for the pilot. |

### Layer 2 · UNDER THE HOOD (exists, but not as in-app screens)
*These v0.1 ideas are NOT dropped — they move to the backend and reach students via email/WhatsApp.*
| Concept | Where it lives now |
|---------|--------------------|
| **Home / Today** (today's unlock, what's next) | The day pages + the date-based publish schedule do this job. |
| **Progress / streak** | Computed in the Sheet, pushed to students by **n8n via email + WhatsApp**. Not an in-app screen. |
| **Journey / Kanban (In Progress / Done / Past)** | Internal view for *us/instructor* — a Sheet tab / pivot, not a student-facing board. |
| **Rewards tracking** | A Sheet column ("earned / what it unlocked"); claimed offline. No wallet. |
| **Dashboards** | Built inside Google Sheets (charts / pivots) from the per-day tabs. |

### Layer 3 · DEFERRED (cohort 2 / leadership decision)
*Build only if the pilot works and leadership wants a durable platform.*
- OAuth + accounts + per-user state.
- In-app personalized **Home/Today** and **Journey (Kanban)** screens, in-app streak UI.
- Automated **Certifications** issuance + verification (pilot: manual/offline).
- **Refer & Earn** tracking (pilot: merit-based admission; referral via form/manual).
- Credits wallet (explicitly not building — email-based instead).
- In-app push notifications (pilot: email + WhatsApp only).

---

## Design & navigation (client-facing)
**Design is a first-class deliverable.** With no auth/dashboard, the design *is* the product —
the polish is the perceived value. SEO is a non-priority, so we're free to go heavy on motion,
video, big type, dark mode, etc. Visual design owned by the user; built in **Google Stitch**
(force **desktop/web** layouts — Stitch defaults to mobile).

### Screens to design (unique layouts only)
1. **Landing page** — first-impression hero.
2. **Day 0 — Explore hub** — the **master page template.** Design this well; **replicate its design
   for all Day 1…N pages.** Per-day component differences are added later as content lands (we
   don't design all days now — content varies and is unknown).
3. **Form success / feedback** state — "✓ submitted" confirmation after a challenge/project submit.
4. **Help / Ask for help** page.
5. **"Unlocks on [date]" / locked** state — for a day not yet published.
> Day 1…N = ONE template reused, not N screens. Final-day project submission = the day template
> with a repo+video form, not a new screen.

### Navigation — two flows (design both in Stitch, then pick)
- **Flow A — Tabs:** nav shows `Day 0 · Day 1 · … · Day N` as items. Direct; crowds the header at 14 days.
- **Flow B — Calendar (scalable, likely winner):** single **"Day"** nav item → opens the current
  month's calendar (driven by the browser date), cohort dates highlighted + labeled Day 0/1/2…;
  click a date → that day's page. One nav item, scales to 5 or 14. **The calendar doubles as the
  visible "Journey"/unfurl** — each date carries a status with no per-user state needed:
  - **past → done**, **today → active**, **future → locked ("unlocks [date]")**.
  - 5 vs 14 days = config (start date + day count maps dates → Day labels).
- **Both flows:** add **Prev / Next day** buttons on every day page (sequential nav). They
  **respect the schedule** — "Next" into a locked day shows the "unlocks [date]" state; "Previous"
  always works.
- **Header/nav is a shared component** — identical across all screens.

## Day 0 — "Explore & Explain" (content hub)
Modeled on the reference screenshot. Adapted to AI building:
- 👋 Welcome Aboard
- 🚀 Start Here!
- ℹ️ Bootcamp 101
- 📌 Bookmark this!
- 💬 A Message From [Sunstone lead]
- ⏳ Let's Bust Some Myths!
- 💪 A Week In The Life of An AI Builder
- 🤔 Think Like a User
- 🖊️ Learning Commitment Code
- ⏸️ Pause
- 🪁 Inspiration Station

## Backend — Google Sheet tabs (reuse `ai-bootcamp` Apps Script pattern)
One spreadsheet, **email = join key on every row**, one tab per stage:
- `Roster` — all students / total
- `Onboarding` — intake responses
- `Cohort` — who got selected
- `Day 1` … `Day N` — per day: LIP challenge completed / not, project submitted, etc.
- (Day N) **Final project** — repo URL + video link
Dashboards/streaks are pivots/formulas over these tabs; n8n reads them for personalization.

---

## Enrollment data pipeline (build plan — v0.3, pending approval)
> Detailed design for **registration → deduped → enrolled → tasks**. Refines the rough tab list above.
> **Golden rule:** the website only **collects** data (Sheets 1, 6, forum). ALL dedupe / test /
> enrolled / attendance logic lives **inside Google Sheets** (formulas + manual review + n8n) — never
> in the website. **Anchor across every sheet = the 6-digit User ID.** The key a student actually
> types = their **`@sunstone.in` email** (the ID is resolved from email by a lookup).

### The funnel (7 sheets)
| # | Sheet | Filled by | Purpose |
|---|-------|-----------|---------|
| 1 | `Registrations_Raw` | **Website** (append) | Every submission, duplicates included. Never hand-edited. |
| 2 | `Registrations_Deduped` | Sheet formula | One row per unique **email**; **canonical User ID locked here**. |
| 3 | `Gate_Test` | Manual + lookups | A **Test = Pass/Fail** column you fill (deposit option later). |
| 4 | `Enrolled` | Sheet formula | **Enrolled = yes/no**, driven by Sheet 3. |
| 5 | `Attendance` | Manual grid | Students × days; tracks drop-offs. |
| 6 | `Tasks_LIPs` | **Website** (append) | Every task/LIP with date/time; User ID resolved from email by lookup. |
| 7+ | Forum sheets | **Website** (read+write) | Threads / replies / votes — see Forum section (separate build). |

### Keys & relationships (how each sheet maps to the next)
Two keys do all the work: **EMAIL** (what the student types; unique because `@sunstone.in`) and the
**USER ID** (the internal anchor). Email is used once to dedupe; everything after links on User ID.

```
   EMAIL (typed)                ┌─────────────────────────────────────────────┐
   ID minted per session  ────▶ │ 1  Registrations_Raw      (website writes)   │  one person can have
                                │    every submission, dupes included          │  MANY rows here
                                └───────────────────┬─────────────────────────┘
                                                    │
                            dedupe on  EMAIL  →  keep the FIRST row
                            (this LOCKS that person's canonical USER ID)
                                                    │
                                                    ▼
                                ┌─────────────────────────────────────────────┐
                                │ 2  Registrations_Deduped     (formula)       │  exactly ONE
                                │    UNIQUE key = EMAIL · ANCHOR = USER ID      │  row per person
                                │    (full record: name, phone, program, …)    │
                                └───────────────────┬─────────────────────────┘
                                                    │  link everything below on  USER ID
            ┌───────────────────────────────────────┼───────────────────────────────────┐
            ▼                                        ▼                                   ▼
   ┌──────────────────┐   USER ID         ┌──────────────────┐   USER ID      ┌──────────────────┐
   │ 3  Gate_Test     │ ───── reads ────▶ │ 4  Enrolled      │                │ 5  Attendance    │
   │   Test=Pass/Fail │                   │   yes / no       │                │   day-by-day grid│
   └──────────────────┘                   └──────────────────┘                └──────────────────┘

   ┌──────────────────────────────────────────────────────────────────────────────────────────┐
   │ 6  Tasks_LIPs   (website writes)                                                            │
   │    student types EMAIL  ──(XLOOKUP in Sheet 2)──▶  USER ID   ← this is how a task ties to   │
   │    + Day, Type, URLs, timestamp                                  the right enrolled person  │
   └──────────────────────────────────────────────────────────────────────────────────────────┘

   7+  Forum   →  posts/replies/votes tagged by  ANONYMOUS HANDLE  (localStorage browser ID,
                  e.g. "Suicidal Squirrel" — NOT the @sunstone.in User ID)
```

| Link | Matched on | Note |
|------|-----------|------|
| Sheet 1 → Sheet 2 | **Email** | dedupe; keep first row → locks canonical User ID |
| Sheet 2 → Sheets 3 / 4 / 5 | **User ID** | the anchor flows down |
| Sheet 3 → Sheet 4 | **User ID** | Enrolled reads the Test result |
| Sheet 6 → the person | **Email → User ID** | student types email; sheet resolves the ID via Sheet 2 |
| Forum (7+) → author | **Anonymous browser handle** | localStorage-based (e.g. "Suicidal Squirrel"); separate from the registration User ID |

### Sheet-by-sheet schema
**Sheet 1 — `Registrations_Raw`** (website appends a row per submission; do not hand-edit):
`Timestamp | UserID | Name | Email | Phone | Program | CGPA | Build Idea | Artefact | Why`

**Sheet 2 — `Registrations_Deduped`** (pure formulas; auto-updates; one row per email).
**Carries the FULL record — same fields as Sheet 1**, just deduped:
`UserID | Name | Email | Phone | Program | CGPA | Build Idea | Artefact | Why | First Registered`
- Unique emails (the dedupe): `=UNIQUE(FILTER(Registrations_Raw!D2:D, Registrations_Raw!D2:D<>""))`
- Every other column = **XLOOKUP by email**, which returns the **first** matching row = the first
  registration (so the canonical UserID, name, phone, program, CGPA, build idea, artefact, why, and
  first-registered timestamp all come from that person's first submission). Example for UserID:
  `=ARRAYFORMULA(IF(email="","", XLOOKUP(email, Registrations_Raw!Email, Registrations_Raw!UserID)))`
- (We **assume no 6-digit ID collision**, per decision.)

**Sheet 3 — `Gate_Test`** (identity auto-pulled from Sheet 2; **Test typed by hand**):
`UserID | Name | Email | Test (Pass/Fail) | Notes`

**Sheet 4 — `Enrolled`** (formula): `UserID | Name | Email | Enrolled`
- `Enrolled = IF(test="Pass","yes","no")` (or `=FILTER(Gate_Test… , Test="Pass")`).

**Sheet 5 — `Attendance`** (manual): `UserID | Name | Day 0 | Day 1 | … | Day 5 | Still Active?`

**Sheet 6 — `Tasks_LIPs`** (website appends; UserID is a lookup, not typed by the student):
`Timestamp | Email | UserID(lookup) | Day | Type (daily/final) | Tech/Repo URL | LinkedIn/Video URL`
- UserID column = `=IFERROR(XLOOKUP(B2, Registrations_Deduped!A:A, Registrations_Deduped!B:B), "unmatched")`
- Students never type the ID — they type their email; the sheet maps email → canonical ID.

### The 6-digit User ID — lifecycle
1. Minted as a **random 6-digit number when the Cara session starts**; stamped on the Sheet 1 row.
2. Because it's per-session, **Sheet 1 can hold several IDs for the same person** (expected).
3. **Sheet 2 locks the FIRST ID per email** as that person's permanent anchor (assume no collision).
4. Everywhere downstream, join by **email → ID** (students never see/type the ID).

### Website changes (Cara intake — `web/components/CaraIntake.js`)
1. **Email becomes Question 1.**
2. **Hard `@sunstone.in` rule** — reject any other domain with a friendly message; can't proceed.
3. **Generate the 6-digit ID at session start**; include it in the final submission payload.
4. On finish: **POST to the Apps Script** (`type: "registration"`) → Sheet 1 (replaces the current
   localStorage stash). Then show the disclaimer: *"You'll get a confirmation email within ~15 minutes.
   If it doesn't arrive, just re-register."*
5. **No live duplicate check** (by design — Sheets logging can lag; the domain rule + disclaimer cover it).

### The "doorman" — one Apps Script Web App (reuse `ai-bootcamp/backend` pattern)
- Single deployment URL, used everywhere. `doPost` routes by a `type` field:
  - `type:"registration"` → append to `Registrations_Raw`
  - `type:"submission"` → append to `Tasks_LIPs`
  - (later) `type:"thread"|"reply"|"vote"` → forum sheets; `doGet` → forum read
- Posts as `text/plain` JSON to avoid CORS preflight; returns `{ ok: true }`.

### Confirmation & safety net
- Disclaimer copy shown on the Cara success screen (above).
- The **actual confirmation email + "re-register" loop is automated downstream** (n8n / Hermes AI —
  decided later), **not** by the website.

### Decide later (not blockers)
- Test vs refundable deposit for Sheet 3 (using a Pass/Fail **Test** column for now).
- Whether to **show the student their 6-digit ID** on the success screen (optional; it's not a login).
- Forum sheet schema (Option B) — separate build after enrollment.

## AI & Engagement layer (v0.4 — how students get reached)
> Everything outbound — confirmations, nudges, rewards, marketing — runs inside the **same Google
> Sheet + Apps Script**. **No n8n, no external tool, no webhook hosting.** Claude (AI) drafts the
> personalized emails, a **human approves**, and Apps Script sends via `MailApp.sendEmail`.

### Philosophy (why it's shaped this way)
- **Build light / one tool.** All of it lives in the Sheet + Apps Script we already have. We
  deliberately **dropped n8n** — adding a second tool + hosting a webhook is effort not worth it for a
  short pilot. If we can do it in one place, we do.
- **Human-in-the-loop (HITL) first.** Nothing reaches a student until a human ticks an approval box.
  It's a safety + quality gate for the pilot; we can relax it to auto-send later once trusted.
- **Claude = brain, Apps Script = hands.** Claude *analyses + drafts* the personalized emails; Apps
  Script is the dumb, reliable *sender*. The Sheet is the **handoff + the send-log**.
- **Sandbox the AI.** Claude gets **read-only** on the data and **write-only on the two email tabs** —
  never write access to the student database.

### What we're actually building (locked)
Three new tabs in the **same** spreadsheet:

| Tab | Kind | `Type` dropdown | Body written by | HITL |
|-----|------|-----------------|-----------------|------|
| `Templatized_Emails` | template + merged data (no AI) | Registration confirmation · Enrollment confirmation · Task/LIP receipt · Certification | Apps Script (template + data) | ✅ tick → send |
| `Personalized_Emails` | AI-written | **Re-engagement** · **Rewards** | **Claude** (analysis) | ✅ tick → send |
| `Marketing_Emails` | broadcast | — | **You** (pre-generated, later) | ✅ / cron |

- **Common columns:** `Date · Type · UserID · Email · Subject · Body · Why · HITL ☑ · Sent? · Sent At`.
- **Sending:** tick `HITL = OK` → an Apps Script **installable/time-based trigger** sends via
  `MailApp.sendEmail`, then stamps `Sent? = yes` + timestamp. (Templatized can auto-approve later;
  HITL is initial-confidence.)
- **Templatized bodies** are derived from the registration/submission data ("thanks, we received your
  Day-N submission; contact us if any issue", etc.). Templates can be injected into the tab.
- **Re-engagement = the personalization engine:** per enrolled student, compute streak from
  `Tasks_LIPs`, analyse their work (GitHub task + registration writings; LinkedIn if reachable) to read
  their journey/mindset, and Claude writes a personalized body → human approves → Apps Script sends.

### Mind map
```
                              ┌─ Templatized → Apps Script merges template + data
                              │     (Registration · Enrollment · Task/LIP · Certification)
            ┌─ 3 EMAIL TABS ──┼─ Personalized → CLAUDE drafts  (Re-engagement · Rewards*)
            │   (same sheet)  │
            │                 └─ Marketing    → YOU pre-generate (cron-published)
            │
 AI &       ├─ FLOW:   Claude reads data (read-only) → drafts into a tab
 ENGAGEMENT │            → human ticks HITL ☑ → Apps Script MailApp.sendEmail → Sent ✓
 (Apps      │
  Script    ├─ SANDBOX: read-only on data · write-only on the 2 email tabs
  only —    │            (enforce via Apps Script endpoint, NOT broad MCP)
  no n8n)   │
            ├─ TRADE-OFFS: MailApp ~100/day · installable trigger · MCP broad vs endpoint
            │              · LinkedIn hard to read · no n8n batch/retry/observability
            │
            └─ PARKED:  Rewards engine* · Certification e-sign · Marketing content
                        · full autonomy (drop HITL) · Hermes AI · n8n · WhatsApp
```

### AI access / sandbox model
Claude must be **read-only on the backend data** and **write-only on `Templatized_Emails` +
`Personalized_Emails`** — nothing else. How to enforce it (decision pending):
- **MCP (Sheets/Drive):** simplest to wire, but gives Claude **broad** read-write across the Google
  account/file — it **cannot** enforce the 2-tab sandbox.
- **Purpose-built Apps Script endpoint:** can hard-limit Claude to "read the allowed data, write only
  those 2 tabs." More build, but it *actually enforces* the sandbox.
- **Leaning: endpoint** for the real sandbox; MCP only as a quick-start. (TBD.)

**Why an API token (password):** the Apps Script URL is **public** (it must be — students' browsers post
the forms to it). The new per-user *read* endpoints return student PII (names, emails, phones,
submissions) and the *draft* endpoint writes emails. Without a lock, anyone with the URL could pull all
student data or inject drafts. So those endpoints require a **shared token** — only the analysis scripts
(`analysis/config.json`) and the backend (`Code.gs` `API_TOKEN`) know it. The public form endpoints
(registration/submission) stay token-free; only the data-read + draft-write endpoints are gated.

### Trade-offs (to revisit)
- `MailApp` caps ~**100 emails/day** on consumer Gmail (fine for 50; Workspace ≈ 1500).
- Tick→send needs an **installable / time-based** trigger — a *simple* `onEdit` trigger isn't allowed
  to send email.
- **MCP = broad access (no sandbox)** vs **endpoint = scoped (more build)** — see above.
- **LinkedIn post text is hard to read** programmatically (login wall) → personalization will likely
  lean on the **GitHub task + their own written answers**; LinkedIn may need paste / API / manual.
- **All-in-Apps-Script** means we give up n8n's batch send, retries, and observability — accepted for
  simplicity at pilot scale.

### Parked / deferred (decide later)
- **Rewards mechanism** — *gray box.* Completion vs merit/journey, cadence (Day 3/5 fun reward?),
  catalogue, how it's decided. Slot reserved in `Personalized_Emails`; engine TBD.
- **Certification + e-sign** — was Layer-3 deferred; now a templatized email slot, but the cert
  generation + instructor/organiser e-sign mechanism is a **scope-up**, TBD.
- **Marketing content** — you pre-generate later; Apps Script cron publishes.
- **Full autonomy** — drop HITL / auto-send once trusted; schedule Claude's daily analysis.
- **Hermes AI** — researched, **rejected for pilot** (new/agentic, API cost, no advantage over
  Claude + Apps Script). Revisit if a durable autonomous agent is wanted.
- **n8n / WhatsApp** — dropped for pilot; revisit if WhatsApp, unattended scheduling, or batch
  observability become real needs.


## Community cohort wall (auto-generated) — planned
> The `/community` page's member cards **auto-fill from enrolled students** — as each new student is
> enrolled, their card appears. No manual upkeep.

- **Card:** initials-avatar · **name** · **LinkedIn** icon. **No role** (everyone's a student — decided).
- **Data source:** the **`Enrolled`** sheet (students marked `Pass`). Already exposed via
  `?action=enrolledList`. New enrollee → appears on next page load (near-real-time at ~50 people).
- **Serving / privacy (important):** the community page is **public**, but the enrolled data is PII.
  So a server-side **`/api/members`** route returns **only display-safe fields (name, LinkedIn,
  initials)** — **never email/phone**, and the API token stays hidden from the browser. The public
  page calls our own route, not the gated endpoint.
- **New field — LinkedIn:** add a **"LinkedIn profile URL"** question to the Cara intake → a new
  `LinkedIn` column threaded through **`Registrations_Raw` → `Registrations_Deduped` → `Enrolled`**.
- **Photo:** **initials avatar for the pilot** (we don't collect photos). Real photos are a later,
  bigger lift — either **student upload** (needs image storage: Drive/host; Sheets can't hold images)
  or **pull from the college DB** (needs an integration). Deferred.
- **Frontend:** the member grid becomes **data-driven** (renders from `/api/members`).

**Open question:** show **full names** or **first-name-only** publicly (consent)?
**Status:** designed, not yet built.

## Locked decisions (pilot)
| # | Decision | Call |
|---|----------|------|
| 1 | Cohort length (5d vs 2wk) | **Content-only, not architecture.** Days are a config/content list; flip later. |
| 2 | Daily Challenge vs Practice/LIP | **One engine.** Re-skin into a 2nd "Practice" surface only if marketing wants it. |
| 3 | Rewards | **Abstract + delivered out-of-band (email + WhatsApp), claimed offline.** Reward type defined per-day in content (goodie, voucher, asset, credits, anything). No money balance in-app. |
| 4 | Credits wallet | **Not building.** Email-based instead. |
| 5 | Nudges | **No in-app push.** Reach-out via email + WhatsApp (classes are offline). |
| 6 | Day 0 | **"Explore & Explain" content hub** (one-time onboarding, then stays accessible). |
| 7 | Auth | **No OAuth.** Static public site; identity = form email vs roster. Deferred to cohort 2 / leadership. |
| 8 | Backend | **Google Sheet + Apps Script**, ~50 students. No DB/Supabase. Email = join key. |
| 9 | Engagement | **n8n** computes streaks + sends personalized **email + WhatsApp**. No in-app dashboard. |
| 10 | Content | Authored in **Notion → `.md` → repo**, rendered by a shared template. Notion API pipeline deferred. |
| 11 | Publishing/unlock | Date-scheduled publish (hand-deploy or free GitHub Actions/Vercel cron). No Railway. |
| 12 | Forum persistence | **Option B (pilot): Google Sheet + Apps Script** (read on load, append posts). Upgrade to **Option C (real DB)** = leadership call. Trade-offs (vote race, not real-time, etc.) in the "Forum" section above. |
| 13 | AI/email engine | **Apps Script + Sheet only (no n8n)**. 3 tabs (Templatized · Personalized · Marketing); Claude drafts personalized, **HITL tick → `MailApp.sendEmail`**. AI sandboxed: read-only data + write-only the 2 email tabs. |
| 14 | Community wall | **Auto-generated from `Enrolled`** (initials-avatar · name · LinkedIn; no role). Served via PII-stripped `/api/members`. LinkedIn field added to intake + 3 sheets. Photos deferred (upload/college-DB). Planned, not built. |

## Open questions / TBD
- Final site stack for the `.md`-rendered static pages (decide before scaffolding).
- Certificate design + (manual) verification mechanism.
- Exact reward catalogue (TBD by you, on real ground).
- Day count for the pilot (5 vs 14) — content decision only.

## Build order (proposed)
1. Lock the day-unfurl flow + page layout (Miro board, once authed).
2. Generate the landing + day-page layouts with Stitch (force desktop/web).
3. Scaffold the static site + the `.md` → styled-page render pipeline (the engine).
4. Wire forms → Apps Script → Google Sheet (reuse `ai-bootcamp` pattern).
5. Fill in Day 0 + day content from Notion `.md` exports.
6. (External) n8n flows for streak + email/WhatsApp.
