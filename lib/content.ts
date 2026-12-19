// Single source of truth, taken only from the resume. Do not add facts that are not in it.
export const profile = {
  name: "Ameer Hamza Ansari",
  roles: ["Full Stack Developer", "AI Automation Engineer"],
  location: "Lucknow, Uttar Pradesh, India",
  summary:
    "Full Stack Engineer and AI Automation Specialist with 2+ years of experience building scalable web applications and automating business workflows, focused on reducing manual effort and shipping reliable software.",
  email: "alhamzaaaaaofficial@gmail.com",
  phone: "+91 9044033600",
  links: {
    linkedin: "https://www.linkedin.com/in/ameer-hamza-ansari-6260912b7",
    github: "https://github.com/alhamzaaaaa",
  },
} as const;

export type Milestone = { period: string; title: string; org: string; kind: "education" | "work"; tags: string[]; points: string[] };

// Chronological order drives the Know Me pipeline. Each metric appears once (see PROJECT_PROGRESS.md).
export const journey: Milestone[] = [
  { period: "2023 – 2026", title: "Bachelor of Computer Applications", org: "Integral University, Lucknow", kind: "education", tags: ["CGPA 7.7/10"], points: ["Graduated with a CGPA of 7.7/10."] },
  { period: "Feb 2024 – Jun 2026", title: "Full Stack Developer & AI Automation Engineer", org: "Self-employed", kind: "work", tags: ["MERN", "n8n", "Google Apps Script", "Google Workspace"],
    points: ["Built responsive MERN applications, improving page load times by approximately 20%.", "Developed reusable components and backend APIs, cutting repetitive development effort by approximately 25%.", "Connected Google Workspace and third-party APIs to simplify data management and business operations."] },
  { period: "Mar 2025 – Aug 2025", title: "Full Stack Developer Intern", org: "Nasheedio (remote)", kind: "work", tags: ["React.js", "Node.js", "MongoDB"],
    points: ["Developed application features with React.js, Node.js and MongoDB.", "Debugged and tested features, helping improve application stability."] },
  { period: "Sept 2025 – Present", title: "Full Stack Developer & AI Automation Engineer", org: "CloudFort Technologies, Lucknow", kind: "work", tags: ["MERN", "n8n", "Google Apps Script", "AI APIs"],
    points: ["Develops MERN applications and reusable UI components with API integrations.", "Automated business workflows with n8n and Google Apps Script, reducing manual processing by approximately 30%.", "Integrates AI tools and third-party APIs to reduce manual intervention."] },
  { period: "2026 – Present", title: "Master of Computer Applications", org: "Integral University, Lucknow", kind: "education", tags: ["Currently pursuing"], points: ["Currently pursuing."] },
];

export const capabilities = [
  { title: "Frontend engineering", need: "Interfaces that load fast and stay maintainable", stack: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Redux.js", "Zustand", "TanStack"] },
  { title: "Backend & APIs", need: "Reliable services, auth and real-time features", stack: ["Node.js", "Express.js", "REST APIs", "WebSockets", "JWT"] },
  { title: "Data", need: "Data models that fit the product", stack: ["MongoDB", "PostgreSQL", "Redis", "SQL"] },
  { title: "AI & LLM workflows", need: "AI features wired into real products", stack: ["LLMs", "RAG", "AI Agents", "LangChain", "LangGraph", "MCP", "OpenAI API", "Claude API"] },
  { title: "Business automation", need: "Less manual work in daily operations", stack: ["n8n", "Google Apps Script", "Google Workspace"] },
  { title: "Engineering practice", need: "Software that is tested and ships cleanly", stack: ["Jest", "Vitest", "Playwright", "Postman", "Docker", "AWS", "CI/CD", "Git", "System Design", "DSA", "OOP", "Microservices"] },
] as const;

export const projects = [
  { name: "FlowCRM", stack: ["Google Apps Script", "n8n", "Google Workspace"], repo: "https://github.com/alhamzaaaaa/FlowCRM---Automated-CRM-System.git",
    summary: "A centralized CRM for leads, clients, follow-ups and sales activity, consolidating 5 core business modules.",
    features: ["Automated lead assignment", "Follow-up reminders", "Proposal generation"], note: "Designed to target a 20% reduction in repetitive manual tasks." },
  { name: "FLIPPER", stack: ["MongoDB", "Express.js", "React.js", "Node.js"], live: "https://flipper-frontend.onrender.com", role: "Project lead",
    summary: "A language-based chat application with real-time messaging and language-focused communication features.",
    features: ["Real-time messaging", "Language-focused communication", "Modular architecture across 3 integrated layers"], note: "Led frontend, backend and database development." },
] as const;
