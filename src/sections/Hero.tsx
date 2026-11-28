import { Link } from "react-router-dom";
import { ResumeDownload } from "../components/ResumeDownload";
import { zhongkeXingtu } from "../data/projects/zhongke-xingtu";
import { profile } from "../data/resume";

const base = import.meta.env.BASE_URL;

export function Hero() {
  return (
    <section className="hero" id="top" tabIndex={-1} aria-labelledby="hero-title">
      <div className="site-shell">
        <div className="hero__grid">
          <div className="hero__identity">
            <h1 id="hero-title">{profile.name}</h1>
            <p className="hero__role marked">{profile.headline}</p>
            <p className="hero__intro">{profile.tagline}</p>
            <div className="action-row">
              <ResumeDownload />
              <Link className="action action--text" to="/#projects">
                查看项目 <span aria-hidden="true">↘</span>
              </Link>
            </div>
          </div>
          <div className="hero__portrait">
            <img
              src={base + profile.photo}
              alt={profile.name + "的证件照"}
              width="400"
              height="526"
              fetchPriority="high"
            />
          </div>
          <Link className="hero__proof" to={"/project/" + zhongkeXingtu.slug} aria-label="查看云海平台 GIS 项目">
            <img src={base + zhongkeXingtu.cover} alt="云海平台矢量制图工作区" width="1920" height="945" />
          </Link>
        </div>
        <div className="hero__education">
          <span>{profile.education}</span>
          <span>2027 届</span>
        </div>
      </div>
    </section>
  );
}
