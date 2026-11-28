import { Link } from "react-router-dom";
import { capabilityDimensions } from "../data/resume";

export function About() {
  return (
    <section className="capabilities site-shell" id="capabilities" tabIndex={-1} aria-labelledby="capabilities-title">
      <h2 className="section-rule" id="capabilities-title"><span className="marked">核心能力</span></h2>
      <div className="capabilities__grid">
        {capabilityDimensions.map((dimension) => (
          <article className="capability" key={dimension.title}>
            <h3>{dimension.title}</h3>
            <p>{dimension.summary}</p>
            <ul>
              {dimension.evidence.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <Link
              className="action action--text"
              to={"/project/" + dimension.projectSlug}
              aria-label={"查看" + dimension.title + "案例"}
            >
              相关案例 <span aria-hidden="true">↗</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
