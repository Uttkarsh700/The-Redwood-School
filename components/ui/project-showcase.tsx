import projects from "@/lib/data/showcase-projects.json";
import { ProjectCarousel } from "./project-carousel";
import { ProjectWireframe } from "./project-wireframe";
import s from "./project-showcase.module.css";

export function ProjectShowcase() {
  return <ProjectCarousel count={projects.length}>
    {projects.map((project, index) => <article key={project.number} className={s.card} aria-labelledby={"project-" + project.number}>
      <ProjectWireframe index={index} />
      <div className={s.copy}>
        <div className={s.meta}>{project.specialization}</div>
        <h3 id={"project-" + project.number}><span>{project.title}</span></h3>
        <p className={s.industry}>{project.industry}</p>
        <p className={s.description}><span>{project.description}</span></p>
        <div className={s.stack}><span>Tools</span><ul>{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul></div>
      </div>
    </article>)}
  </ProjectCarousel>;
}
