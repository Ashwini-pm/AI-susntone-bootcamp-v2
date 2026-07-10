// Single source of truth for the resource modules + their lessons.
// Used by the Resources hub (/assets) accordion and each resource page's Course Overview.
export const RESOURCE_HUB_TITLE = "Career & Technical Resources";

export const modules = [
  {
    n: 1,
    id: "day1",
    name: "Day 1: AI Foundations",
    lessons: [
      { slug: "how-llms-actually-work", title: "How LLMs Actually Work", readTime: "15 min read" },
      { slug: "prompting-is-a-real-skill", title: "Prompting Is a Real Skill", readTime: "20 min read" },
    ],
  },
  {
    n: 2,
    id: "day2",
    name: "Day 2: Build with AI",
    lessons: [
      { slug: "from-brief-to-working-app", title: "From Client Brief to Working App", readTime: "20 min read" },
      { slug: "what-is-an-api", title: "What Is an API, Really", readTime: "15 min read" },
    ],
  },
  {
    n: 3,
    id: "day3",
    name: "Day 3: Automation with n8n",
    lessons: [
      { slug: "webhooks-and-n8n", title: "Give Your App a Doorbell: Webhooks + n8n", readTime: "25 min read" },
    ],
  },
];

export function moduleForSlug(slug) {
  return modules.find((m) => m.lessons.some((l) => l.slug === slug)) || null;
}
