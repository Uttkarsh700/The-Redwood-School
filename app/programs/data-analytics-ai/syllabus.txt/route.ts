import { analyticsProgram } from "@/lib/data/analytics-program";
import { modules } from "../course-content";

export const dynamic = "force-static";

export function GET() {
  const sections = modules.map(unit => [
    "Month " + unit.month + " — " + unit.title,
    unit.tools,
    unit.lesson,
    "Portfolio work: " + unit.work,
  ].join("\n"));
  const introduction = [analyticsProgram.name, "The Redwood School", analyticsProgram.duration + " · Live online · For beginners"].join("\n");
  return new Response([introduction, ...sections].join("\n\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": 'attachment; filename="Redwood-Data-Analytics-and-AI-Syllabus.txt"',
    },
  });
}
