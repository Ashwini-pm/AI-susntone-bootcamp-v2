// "What will you learn" — all five days in one row. Content sourced from the program proposal.

const DAYS = [
  {
    day: "Day 1",
    title: "AI foundations & prompting",
    topics: [
      "LLM mechanics & the AI landscape",
      "Prompting: zero-shot, few-shot, chain-of-thought",
      "System, role & structured output",
      "Asset generation: image, video, deck",
    ],
    tools: ["Claude", "ChatGPT", "Gemini", "Gamma"],
  },
  {
    day: "Day 2",
    title: "Problem scoping & frontend build",
    topics: [
      "Product thinking: user, problem, MVP",
      "Intro to Lovable & AI-native builders",
      "Prompting inside Lovable for UI",
      "Ship a navigable frontend — no code",
    ],
    tools: ["Lovable", "Claude"],
  },
  {
    day: "Day 3",
    title: "Add intelligence: backend & workflows",
    topics: [
      "Backend mental model: data, logic, integrations",
      "Workflow automation with n8n",
      "AI workflows: triggers & nodes",
      "Connect frontend to backend end-to-end",
    ],
    tools: ["n8n", "Claude", "Claude Code"],
  },
  {
    day: "Day 4",
    title: "Make it real: test, debug & polish",
    topics: [
      "Testing mindset & edge-case thinking",
      "AI-assisted debugging via prompting",
      "UI polish: copy, spacing, visual fixes",
      "README & docs generation with AI",
    ],
    tools: ["Lovable", "n8n", "Claude"],
  },
  {
    day: "Day 5",
    title: "Deploy, document & interview-ready",
    topics: [
      "Deploy the live product on Vercel",
      "GitHub push + story-driven README",
      "Interview narrative: problem → approach → outcome",
      "Capstone briefing & group formation",
    ],
    tools: ["Vercel", "GitHub", "Claude"],
  },
];

function DayCard({ d, className = "" }) {
  return (
    <div className={`bg-white rounded-lg shadow-sm p-6 flex flex-col h-full ${className}`}>
      <p className="font-label-sm text-label-sm text-secondary mb-2">{d.day}</p>
      <h3 className="font-headline-md text-[18px] leading-snug text-on-surface mb-5">{d.title}</h3>
      <ul className="space-y-2.5">
        {d.topics.map((t) => (
          <li key={t} className="flex items-start gap-2 text-on-surface-variant font-body-md text-[15px] leading-snug">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CurriculumSection() {
  return (
    <section className="py-24 px-margin-desktop bg-background" id="detailed-curriculum">
      <div className="max-w-container-max mx-auto">
        <h2 className="font-headline-lg text-headline-lg text-center text-on-surface mb-4">What will you learn</h2>
        <p className="text-center text-body-lg text-on-surface-variant mb-16 max-w-2xl mx-auto">
          Five onsite days. A guided project, your own capstone, and interview prep — build from day 1, no
          slide-only sessions.
        </p>

        {/* All five days in one row on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {DAYS.map((d) => (
            <DayCard key={d.day} d={d} />
          ))}
        </div>
      </div>
    </section>
  );
}
