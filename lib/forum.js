// Forum data model — single source of truth for the community forum.
// Frontend-only for now (ForumBoard holds live state in React); wire to the Google Sheet/Apps
// Script backend later. createdAt is a relative number for seeds; new posts use Date.now().

export const CATEGORIES = [
  { name: "General", icon: "forum" },
  { name: "Technical Help", icon: "code" },
  { name: "Career Support", icon: "work" },
  { name: "Project Feedback", icon: "rate_review" },
];

export const seedThreads = [
  {
    id: 1,
    pinned: true,
    author: "Instructor Team",
    avatar: { letter: "I", bg: "bg-[#2563eb]" },
    timeLabel: "Pinned",
    createdAt: 4,
    category: "General",
    title: "Module 3 Submission Guidelines & Expectations",
    body:
      "Please read carefully before submitting your final RAG implementation projects. Ensure all API keys are removed and requirements.txt is included. Submissions that leak credentials will be asked to resubmit.",
    tags: ["Submissions", "RAG"],
    votes: 142,
    userVote: null,
    views: "4.2k",
    replies: [
      {
        id: 101,
        author: "Anonymous_Byte",
        avatar: { icon: "psychology", bg: "bg-gradient-to-br from-teal-400 to-blue-500" },
        timeLabel: "1 hour ago",
        createdAt: 41,
        body: "Quick q — does the README need the architecture diagram, or is a text description fine?",
        votes: 6,
        userVote: null,
      },
      {
        id: 102,
        author: "Instructor Team",
        avatar: { letter: "I", bg: "bg-[#2563eb]" },
        timeLabel: "45 min ago",
        createdAt: 42,
        body: "A text description is fine, but a simple diagram scores higher with recruiters. Either works.",
        votes: 11,
        userVote: null,
      },
    ],
  },
  {
    id: 2,
    pinned: false,
    author: "Anonymous_Byte",
    avatar: { icon: "psychology", bg: "bg-gradient-to-br from-teal-400 to-blue-500" },
    timeLabel: "2 hours ago",
    createdAt: 3,
    category: "Technical Help",
    title: "Struggling with Context Window limits in LangChain",
    body:
      "I'm trying to feed a large PDF into my LLM, but I keep hitting the token limit. What's the best strategy for chunking and retrieval in this scenario? Code snippet attached.",
    tags: ["LangChain", "LLMs", "Python"],
    votes: 28,
    userVote: "up",
    replies: [
      {
        id: 201,
        author: "Silent_Script",
        avatar: { icon: "terminal", bg: "bg-gradient-to-br from-purple-400 to-pink-500" },
        timeLabel: "1 hour ago",
        createdAt: 31,
        body: "Split on structure (headings/paragraphs), not fixed token counts, then re-rank the top chunks before stuffing the prompt.",
        votes: 9,
        userVote: null,
      },
    ],
  },
  {
    id: 3,
    pinned: false,
    author: "Silent_Script",
    avatar: { icon: "terminal", bg: "bg-gradient-to-br from-purple-400 to-pink-500" },
    timeLabel: "5 hours ago",
    createdAt: 2,
    category: "Career Support",
    title: "How to highlight Bootcamp projects on resume without professional experience?",
    body:
      "Transitioning from a non-tech background. How do I make the final Capstone project look substantial enough to get past ATS scanners for a Junior MLE role?",
    tags: ["Resume", "Placement"],
    votes: 12,
    userVote: null,
    replies: [
      {
        id: 301,
        author: "Curious_Coder",
        avatar: { icon: "rocket_launch", bg: "bg-gradient-to-br from-amber-400 to-orange-500" },
        timeLabel: "3 hours ago",
        createdAt: 21,
        body: "Lead with the live URL and the problem it solves. Recruiters care about shipped > coursework.",
        votes: 4,
        userVote: null,
      },
    ],
  },
  {
    id: 4,
    pinned: false,
    author: "Curious_Coder",
    avatar: { icon: "rocket_launch", bg: "bg-gradient-to-br from-amber-400 to-orange-500" },
    timeLabel: "30 min ago",
    createdAt: 3.5,
    category: "Project Feedback",
    title: "n8n webhook returns 500 intermittently when connecting Lovable frontend",
    body:
      "I wired my Lovable frontend to an n8n workflow for the Clinic Assistant, but the webhook returns 500 every few requests. Anyone seen this and know the fix?",
    tags: ["n8n", "Deployment"],
    votes: 3,
    userVote: null,
    replies: [],
  },
];
