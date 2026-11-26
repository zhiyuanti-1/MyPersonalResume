import { useEffect } from "react";
import { Link } from "react-router-dom";
import { SiteHeader } from "../components/SiteHeader";
import { profile } from "../data/resume";

export function NotFound() {
  useEffect(() => {
    document.title = "页面未找到 · " + profile.name;
    return () => { document.title = profile.name + " · " + profile.role; };
  }, []);

  return (
    <>
      <SiteHeader />
      <main className="site-shell missing-page">
        <h1 className="marked">页面未找到</h1>
        <Link className="action action--primary" to="/#top">返回首页 <span aria-hidden="true">↗</span></Link>
      </main>
    </>
  );
}
