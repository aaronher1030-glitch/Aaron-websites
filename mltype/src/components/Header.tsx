import type { View } from "../App";

const LINKS: { id: View; label: string }[] = [
  { id: "practice", label: "practice" },
  { id: "topics", label: "topics" },
  { id: "cheatsheet", label: "cheatsheet" },
  { id: "stats", label: "stats" },
];

type Props = {
  view: View;
  onNavigate: (view: View) => void;
};

export function Header({ view, onNavigate }: Props) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          type="button"
          className="brand"
          onClick={() => onNavigate("practice")}
        >
          ml<span>type</span>
          <span className="brand-cursor" aria-hidden="true">
            _
          </span>
        </button>

        <nav className="site-nav" aria-label="Main">
          {LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              className={`nav-link${view === link.id ? " is-active" : ""}`}
              aria-current={view === link.id ? "page" : undefined}
              onClick={() => onNavigate(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <a
          className="guide-link"
          href="https://hsguide2ai.vercel.app/roadmap"
          target="_blank"
          rel="noreferrer"
          title="Open the HSGuide2AI roadmap"
        >
          roadmap <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
