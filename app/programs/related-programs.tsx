import Link from "next/link";
import { programs } from "@/lib/data/programs";
import s from "./data-analytics-ai/program.module.css";

export function RelatedPrograms({ currentId }: { currentId: string }) {
  return (
    <aside className={s.other} aria-labelledby="related-programs-title">
      <h2 id="related-programs-title">Find the right path for your goals.</h2>
      <div>
        {programs.filter(program => program.id !== currentId).map(program => (
          <Link href={program.href} key={program.id}>
            <div>
              {program.name}
              <small>{program.duration} · {program.audience}<br />{program.description}</small>
            </div>
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
    </aside>
  );
}
