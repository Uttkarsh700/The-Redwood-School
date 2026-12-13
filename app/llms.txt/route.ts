import { absolute, brand, home } from "@/lib/seo";
import { contactEmail, enquiriesEmail } from "@/lib/data/contact";
import { programs } from "@/lib/data/programs";
import { legalGroups } from "@/lib/data/legal";

export const dynamic = "force-static";

export function GET() {
  const link = (label: string, path: string, note: string) => `- [${label}](${absolute(path)}): ${note}`;
  const sections = [
    "# " + brand, "> " + home.description,
    "## Programs and curricula\n" + programs.map(p => link(p.name, p.href,
      `${p.description} ${p.duration}. ${p.audience}. [Curriculum](${absolute(p.href + "#curriculum")}).`)).join("\n"),
    "## Studying at Redwood\n" + [
      link("Learning experience", "/#experience", "Live instruction, office hours and hands-on work."),
      link("Project showcase", "/#projects", "Explore portfolio projects in analytics, machine learning and AI engineering."),
      link("Career support", "/#career-support", "Portfolio preparation, professional profiles and applications."),
      link("Admissions", "/#admissions", "Request a conversation about programs, tuition and enrollment."),
      link("Frequently asked questions", "/resources/faq", "Program choices, learning, admissions, technical requirements and career support."),
      link("Blog and resources", "/blog", "Read practical guides and field notes from the school."),
    ].join("\n"),
    "## Contact\n- [Contact and support](mailto:" + contactEmail + ")\n- [General enquiries](mailto:" + enquiriesEmail + ")",
    "## Policies\n" + legalGroups.flatMap(group => group.entries.map(p => `- [${p.label}](${absolute("/policies#" + p.id)})`)).join("\n"),
  ];
  return new Response(sections.join("\n\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
