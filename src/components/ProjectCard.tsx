import { Link } from "react-router-dom";
import type { ProjectDetail } from "../data/types";

const base = import.meta.env.BASE_URL;

export function ProjectCard({ project, featured = false }: { project: ProjectDetail; featured?: boolean }) {
  const title = featured ? "云海平台" : project.title;
  const href = "/project/" + project.slug;
  const hasMedia = Boolean(project.cover);

  return (
    <article className={`project-card ${featured ? "project-card--featured" : ""} ${hasMedia ? "project-card--media" : ""}`}>
      <div className="project-card__copy">
        {featured ? <p className="project-card__context">{project.context}</p> : null}
        <h3 className={featured ? "" : "marked"}>{title}</h3>
        {featured ? <p className="project-card__stack">OpenLayers · MVT · SSE</p> : null}
        <p className="project-card__summary">{project.subtitle}</p>
        {!hasMedia ? (
          <dl className="project-card__metrics">
            {project.metrics.slice(0, 2).map((metric) => (
              <div key={metric.label}>
                <dt>{metric.label}</dt>
                <dd>
                  {metric.previous ? <span className="project-card__before">{metric.previous} → </span> : null}
                  <strong>{metric.value}</strong>
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
        <Link className={`action ${featured ? "action--primary" : "action--text"}`} to={href} aria-label={"查看项目 · " + title}>
          查看项目 <span aria-hidden="true">↗</span>
        </Link>
      </div>
      {hasMedia ? (
        <div className="project-card__visual">
          <img src={base + project.cover} alt="" loading="lazy" />
        </div>
      ) : null}
    </article>
  );
}
