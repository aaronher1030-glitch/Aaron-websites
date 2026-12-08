import { useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../auth";
import { Avatar } from "./Avatar";

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8.5" r="3.6" />
      <path d="M5 20c0-3.4 3.1-5.6 7-5.6s7 2.2 7 5.6" />
    </svg>
  );
}

export function AccountMenu() {
  const { user, signOut } = useAuth();
  const { pathname } = useLocation();
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (detailsRef.current) detailsRef.current.open = false;
  }, [pathname]);

  useEffect(() => {
    function close(event: Event) {
      const menu = detailsRef.current;
      if (!menu?.open) return;
      if (event instanceof KeyboardEvent) {
        if (event.key === "Escape") menu.open = false;
        return;
      }
      if (event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    }

    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  if (!user) {
    return (
      <NavLink
        className={({ isActive }) =>
          `icon-button account-button${isActive ? " is-active" : ""}`
        }
        to="/groups"
        aria-label="Sign in or open study groups"
        title="Sign in with Google"
      >
        <PersonIcon />
      </NavLink>
    );
  }

  function closeMenu() {
    if (detailsRef.current) detailsRef.current.open = false;
  }

  return (
    <details className="account-menu" ref={detailsRef}>
      <summary className="account-button">
        <Avatar name={user.name} url={user.picture} size={26} />
        <span className="sr-only">Account menu for {user.name}</span>
      </summary>
      <div className="account-menu-panel">
        <div className="account-menu-id">
          <Avatar name={user.name} url={user.picture} size={36} />
          <div>
            <strong className="account-menu-name">{user.name}</strong>
            <span className="account-menu-email">{user.email}</span>
          </div>
        </div>
        <hr className="rule" />
        <NavLink className="account-menu-link" to="/groups" onClick={closeMenu}>
          Your groups
        </NavLink>
        <NavLink className="account-menu-link" to="/progress" onClick={closeMenu}>
          Your progress
        </NavLink>
        <button
          type="button"
          className="account-menu-link account-menu-signout"
          onClick={() => {
            closeMenu();
            void signOut();
          }}
        >
          Sign out
        </button>
        <p className="account-menu-note">
          Signing out leaves your progress on this device and in your account.
        </p>
      </div>
    </details>
  );
}
