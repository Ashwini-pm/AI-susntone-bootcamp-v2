// Single source of truth for the resource modules + their lessons.
// Used by the Resources hub (/assets) accordion and each resource page's Course Overview.
export const RESOURCE_HUB_TITLE = "Career & Technical Resources";

export const modules = [
  {
    n: 1,
    id: "career",
    name: "Career & Placements",
    lessons: [
      { slug: "2024-placement-trends", title: "2024 Placement Trends", readTime: "10 min read" },
      { slug: "resume-optimization-for-ai-roles", title: "Resume Optimization for AI Roles", readTime: "15 min read" },
    ],
  },
  {
    n: 2,
    id: "ai-eng",
    name: "AI Engineering Insights",
    lessons: [
      { slug: "keyhole-view-the-life-of-an-ai-engineer", title: "Keyhole View: The Life of an AI Engineer", readTime: "20 min read" },
      { slug: "advanced-rag-patterns", title: "Advanced RAG Patterns", readTime: "25 min read" },
    ],
  },
  {
    n: 3,
    id: "guides",
    name: "Bootcamp Guides",
    lessons: [
      { slug: "how-to-make-submissions", title: "How to Make Submissions", readTime: "5 min read" },
      { slug: "project-briefs-guidelines", title: "Project Briefs & Guidelines", readTime: "15 min read" },
    ],
  },
];

export function moduleForSlug(slug) {
  return modules.find((m) => m.lessons.some((l) => l.slug === slug)) || null;
}
