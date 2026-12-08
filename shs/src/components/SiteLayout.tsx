import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { AccountMenu } from "./AccountMenu";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  ["/subjects", "Subjects"],
  ["/lessons", "Lessons"],
  ["/bank", "Questions"],
  ["/practice", "Practice"],
  ["/groups", "Groups"],
  ["/progress", "Progress"],
] as const;

function isActivePath(pathname: string, to: string) {
  if (to === "/") return pathname === "/";
  if (to === "/bank") {
    return pathname === "/bank" || pathname.startsWith("/q/");
  }
  if (to === "/practice") {
    return pathname === "/practice" || pathname.startsWith("/drill/");
  }
  if (to === "/groups") {
    return pathname === "/groups" || pathname.startsWith("/groups/");
  }
  return pathname === to || pathname.startsWith(`${to}/`);
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.5 10.5 12 3.5l8.5 7" />
      <path d="M5.5 9.5V20h13V9.5" />
    </svg>
  );
}

function SubjectsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5a2 2 0 0 1 2-2h14v17H6a2 2 0 0 0-2 2V5Z" />
      <path d="M4 17h16" />
    </svg>
  );
}

function QuestionsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h10" />
    </svg>
  );
}

function PracticeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 20h4L19 9l-4-4L4 16v4Z" />
      <path d="M13.5 6.5 17.5 10.5" />
    </svg>
  );
}

function ProgressIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 20v-6M11 20V7M17 20v-9" />
    </svg>
  );
}

function GroupsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19c0-3 2.5-4.8 5.5-4.8s5.5 1.8 5.5 4.8" />
      <circle cx="17" cy="9" r="2.2" />
      <path d="M16 14.4c2.4 0 4.5 1.4 4.5 4.1" />
    </svg>
  );
}

const BOTTOM = [
  { to: "/", label: "Home", icon: <HomeIcon /> },
  { to: "/subjects", label: "Subjects", icon: <SubjectsIcon /> },
  { to: "/bank", label: "Questions", icon: <QuestionsIcon /> },
  { to: "/practice", label: "Practice", icon: <PracticeIcon /> },
  { to: "/groups", label: "Groups", icon: <GroupsIcon /> },
  { to: "/progress", label: "Progress", icon: <ProgressIcon /> },
] as const;

export function SiteLayout() {
  const { pathname } = useLocation();
  const focus = pathname.startsWith("/drill/") && !pathname.endsWith("/results");

  return (
    <div className={focus ? "site site-focus" : "site"}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <NavLink className="brand" to="/" title="Home">
            <Logo />
          </NavLink>
          <nav className="site-nav" aria-label="Primary">
            {NAV.map(([to, label]) => (
              <Link
                key={to}
                to={to}
                className={isActivePath(pathname, to) ? "active" : undefined}
                aria-current={isActivePath(pathname, to) ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="header-tools">
            <NavLink className="btn btn-small btn-ghost about-link" to="/about">
              About
            </NavLink>
            <AccountMenu />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="main" className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <Logo />
            <p>
              An independent reviewer for the Strengthened (MATATAG) Senior High
              School curriculum.
            </p>
          </div>
          <nav className="footer-links" aria-label="Footer">
            <NavLink to="/subjects">Subjects</NavLink>
            <NavLink to="/lessons">Lessons</NavLink>
            <NavLink to="/bank">Questions</NavLink>
            <NavLink to="/practice">Practice</NavLink>
            <NavLink to="/groups">Groups</NavLink>
            <NavLink to="/progress">Progress</NavLink>
            <NavLink to="/about">About</NavLink>
          </nav>
          <div className="footer-note">
            <p>Free to use. No ads and no tracking.</p>
            <p className="footer-fine">
              Signing in with Google is optional. It keeps progress across devices
              and shows a shared group board; guest mode keeps everything on this
              device.
            </p>
            <p className="footer-fine">
              Not affiliated with DepEd or any school. Always check your own
              modules and teacher&rsquo;s notes.
            </p>
          </div>
        </div>
        <div className="footer-stamp-row">
          <p className="footer-stamp">
            Unofficial <span>&middot;</span> independent study aid
          </p>
          <p className="footer-copy">&copy; {new Date().getFullYear()} SHS for Dummies</p>
        </div>
      </footer>

      <nav className="bottom-nav" aria-label="Quick navigation">
        {BOTTOM.map((item) => {
          const active = isActivePath(pathname, item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={active ? "active" : undefined}
              aria-current={active ? "page" : undefined}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
