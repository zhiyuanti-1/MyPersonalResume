import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { SiteHeader } from "../components/SiteHeader";
import { projectsBySlug } from "../data/projects";
import { profile } from "../data/resume";
import { NotFound } from "./NotFound";

const base = import.meta.env.BASE_URL;

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? projectsBySlug[slug] : undefined;

  useEffect(() => {
    if (project) document.title = project.title + " · " + profile.name;
    return () => { document.title = profile.name + " · " + profile.role; };
  }, [project]);

  if (!project) return <NotFound />;

  const route = "/project/" + project.slug;
  const gallery = project.gallery ?? [];
  const business = project.business;
  const isPhoneProject = project.slug === "pixel-life";

  return (
    <>
      <SiteHeader />
      <main className="site-shell detail">
        <div className="detail__return">
          <Link to="/#projects">← 返回首页</Link>
        </div>
        <header className={isPhoneProject ? "detail-hero detail-hero--phone" : "detail-hero"}>
          <div className="detail-hero__copy">
            <p className="marked">{project.context}</p>
            <h1>{project.title}</h1>
            <p className="detail-hero__overview">{project.overview}</p>
            <div className="action-row">
              <Link className="action action--primary" to={route + "#implementation"}>查看技术实现 <span aria-hidden="true">↓</span></Link>
              {gallery.length ? <Link className="action action--text" to={route + "#gallery"}>项目截图 <span aria-hidden="true">↘</span></Link> : null}
            </div>
          </div>
          {project.cover ? (
            <div className="detail-hero__media">
              <img src={base + project.cover} alt={project.title + "项目界面"} />
            </div>
          ) : (
            <div className="detail-hero__audit">
              <h2>智能审计工作流</h2>
              <ol>
                {project.architecture?.find((item) => item.label === "Dify 流水线")?.nodes.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          )}
        </header>
        <dl className="detail-stats">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <dt>{metric.label}</dt>
              <dd>{metric.previous ? <small>{metric.previous} → </small> : null}<strong>{metric.value}</strong></dd>
            </div>
          ))}
        </dl>

        <div className="detail-body">
          <nav className="detail-body__nav" aria-label="案例章节">
            <Link to={route + "#implementation"}>技术实现</Link>
            {business ? <Link to={route + "#case"}>案例分析</Link> : null}
            {gallery.length ? <Link to={route + "#gallery"}>项目截图</Link> : null}
          </nav>
          <div className="detail-body__content">
            <section id="implementation" tabIndex={-1} aria-labelledby="implementation-title">
              <h2 className="marked" id="implementation-title">技术实现</h2>
              <p className="detail-body__stack">{project.tags.join(" · ")}</p>
              <ul className="detail-body__background">
                {project.background.map((item) => <li key={item}>{item}</li>)}
              </ul>
              {project.architecture?.length ? (
                <dl className="detail-flow" aria-label="架构与技术">
                  {project.architecture.map((layer) => (
                    <div key={layer.label}>
                      <dt>{layer.label}</dt>
                      <dd>
                        <span>{layer.nodes.join(" · ")}</span>
                        {layer.note ? <small>{layer.note}</small> : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              {project.challenges.map((challenge) => (
                <article className="detail-note" key={challenge.title}>
                  <h3>{challenge.title}</h3>
                  <p>{challenge.detail}</p>
                </article>
              ))}
            </section>

            {business ? (
              <section id="case" tabIndex={-1} aria-labelledby="case-title">
                <h2 className="marked" id="case-title">案例分析</h2>
                <div className="detail-note">
                  <h3>{business.caseLabel}</h3>
                  <dl className="detail-flow">
                    <div><dt>背景</dt><dd>{business.caseSnippet.context}</dd></div>
                    <div><dt>行动</dt><dd>{business.caseSnippet.action}</dd></div>
                    <div><dt>结果</dt><dd>{business.caseSnippet.result}</dd></div>
                  </dl>
                </div>
                {business.scenarios.map((scenario) => (
                  <article className="detail-note" key={scenario.title}>
                    <h3>{scenario.title}</h3>
                    <p>{scenario.detail}</p>
                  </article>
                ))}
                <ul className="detail-body__background">
                  {business.deliveryStandards.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            ) : null}

            {gallery.length ? (
              <section id="gallery" tabIndex={-1} aria-labelledby="gallery-title">
                <h2 className="marked" id="gallery-title">项目截图</h2>
                <div className={isPhoneProject ? "detail-gallery detail-gallery--phone" : "detail-gallery"}>
                  {gallery.map((shot) => (
                    <figure key={shot.src}>
                      <a href={base + shot.src} target="_blank" rel="noreferrer" aria-label={"查看原图：" + shot.caption}>
                        <img src={base + shot.src} alt={shot.caption} loading="lazy" />
                      </a>
                      <figcaption>{shot.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </div>
        <div className="detail__return">
          <Link to="/#projects">← 返回首页</Link>
        </div>
      </main>
    </>
  );
}
