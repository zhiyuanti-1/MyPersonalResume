import { experiences, skillGroups } from "../data/resume";

const internships = experiences.slice(0, 2);

export function Experience() {
  return (
    <section className="experience site-shell" id="experience" tabIndex={-1} aria-labelledby="experience-title">
      <div className="resume-row">
        <h2 className="resume-row__title marked" id="experience-title">实习经历</h2>
        <ol className="resume-items">
          {internships.map((item) => (
            <li key={item.org} className="resume-job">
              <header>
                <p className="resume-job__date">{item.period.replace("~", " — ")}</p>
                <div>
                  <h3>{item.org}</h3>
                  <p className="resume-job__role">{item.role}</p>
                </div>
              </header>
              <ul>
                {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
      <div className="resume-row">
        <h2 className="resume-row__title marked">技能</h2>
        <dl className="resume-items">
          {skillGroups.map((group) => (
            <div key={group.title} className="resume-skill">
              <dt>{group.title}</dt>
              <dd>{group.items.join("、")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
