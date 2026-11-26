import { useState } from "react";
import { Link } from "react-router-dom";
import { profile } from "../data/resume";

const resume = import.meta.env.BASE_URL + profile.resumeFile;

export function Contact() {
  const [copyStatus, setCopyStatus] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("已复制");
    } catch {
      setCopyStatus("请手动复制");
    }
  }

  return (
    <section className="contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="site-shell">
        <div className="contact__content">
          <div>
            <h2 className="marked" id="contact-title">联系我</h2>
            <div className="action-row">
              <a className="action action--primary" href={"mailto:" + profile.email}>
                发送邮件 <span aria-hidden="true">↗</span>
              </a>
              <a className="action action--text" href={resume} download={profile.name + " - 前端工程师.pdf"}>
                下载简历 PDF <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <dl className="contact__methods">
            <div className="contact__line">
              <dt>邮箱</dt>
              <dd>
                <span>{profile.email}</span>
                <button type="button" onClick={copyEmail} aria-label="复制邮箱">
                  {copyStatus || "复制"}
                </button>
                <span className="sr-only" role="status">{copyStatus}</span>
              </dd>
            </div>
            <div className="contact__line">
              <dt>电话</dt>
              <dd>
                <a href={"tel:" + profile.phone}>
                  {profile.phone} <span aria-hidden="true">→</span>
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <footer className="contact__footer">
          <Link className="site-wordmark" to="/#top" aria-label="郑宇韬，返回顶部">{profile.name}</Link>
          <span>{profile.city}</span>
        </footer>
      </div>
    </section>
  );
}
