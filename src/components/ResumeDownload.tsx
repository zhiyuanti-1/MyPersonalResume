import { useEffect, useRef } from "react";
import { profile, resumeDownloads } from "../data/resume";

const base = import.meta.env.BASE_URL;

export function ResumeDownload({ variant = "primary" }: { variant?: "primary" | "text" }) {
  const details = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);

  useEffect(() => {
    const menu = details.current;
    if (!menu) return;
    function dismiss(event: PointerEvent) {
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  function close() {
    if (details.current) details.current.open = false;
    summary.current?.focus();
  }

  return (
    <details
      className="resume-download"
      ref={details}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !event.currentTarget.open) return;
        event.preventDefault();
        close();
      }}
    >
      <summary className={"action action--" + variant} ref={summary}>
        下载简历 PDF <span aria-hidden="true">▾</span>
      </summary>
      <ul className="resume-download__options">
        {resumeDownloads.map((resume) => (
          <li key={resume.file}>
            <a
              href={base + resume.file}
              download={profile.name + " - " + resume.label + "简历.pdf"}
              onClick={close}
            >
              <span>{resume.label}</span>
              <span aria-hidden="true">↓</span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
