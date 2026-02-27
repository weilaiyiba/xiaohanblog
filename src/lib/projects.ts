export type Project = {
  title: string;
  description: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    title: "Auto Research Briefing",
    description: "A pipeline that summarizes web sources and outputs an executive briefing in minutes.",
    stack: ["Python", "LangChain", "FastAPI"]
  },
  {
    title: "Crawler Ops Dashboard",
    description: "Monitor, schedule, and throttle large-scale crawlers with alerting and retries.",
    stack: ["Python", "Redis", "Celery"]
  },
  {
    title: "AI Script Factory",
    description: "Generate and test automation scripts from natural language specs.",
    stack: ["TypeScript", "Next.js", "Codex"]
  }
];
