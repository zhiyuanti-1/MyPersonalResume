import { Link } from "react-router-dom";
import { profile } from "../data/resume";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-shell site-header__inner">
        <Link className="site-wordmark" to="/#top">{profile.name}</Link>
        <span className="site-header__rule" aria-hidden="true" />
        <nav aria-label="主导航">
          <Link to="/#capabilities">能力</Link>
          <Link to="/#projects">项目</Link>
          <Link to="/#experience">经历</Link>
          <Link to="/#contact">联系</Link>
        </nav>
      </div>
    </header>
  );
}
