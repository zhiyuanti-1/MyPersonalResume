import { ProjectCard } from "../components/ProjectCard";
import { projectSummaries } from "../data/projects";

export function Projects() {
  const [featured, ...otherProjects] = projectSummaries;

  return (
    <section className="projects site-shell" id="projects" tabIndex={-1} aria-labelledby="projects-title">
      <h2 className="section-rule" id="projects-title"><span className="marked">精选项目</span></h2>
      <div className="project-grid">
        <ProjectCard project={featured} featured />
        {otherProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </section>
  );
}
