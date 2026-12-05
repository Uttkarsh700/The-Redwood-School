import { analyticsProgram } from "./analytics-program";
import { scienceProgram } from "./science-program";

export const engineeringProgram = {
  id: "03",
  name: "Applied AI Engineering",
  href: "/programs/applied-ai-engineering",
  audience: "For tech professionals",
  duration: "6 months",
  tuition: 12600,
  description: "Design and deploy intelligent systems using LLMs, RAG, APIs, and agentic workflows.",
  topics: ["LLMs", "RAG", "APIs", "Agentic workflows"],
} as const;

export const programs = [analyticsProgram, scienceProgram, engineeringProgram];
