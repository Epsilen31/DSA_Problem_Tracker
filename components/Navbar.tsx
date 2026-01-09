"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const next = current === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);

    const centerX = event.clientX;
    const centerY = event.clientY;
    const reveal = document.createElement("span");
    reveal.className = "theme-reveal";
    reveal.style.left = `${centerX}px`;
    reveal.style.top = `${centerY}px`;
    document.body.appendChild(reveal);
    window.setTimeout(() => reveal.remove(), 700);
  };

  return (
    <nav className="nav-shell navbar">
      <div className="navbar-inner">
        <div className="navbar-row">
          <div className="navbar-brand">
            <div className="navbar-logo">
              <svg className="navbar-logo-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <h1 className="navbar-title">DSA Problem Tracker</h1>
          </div>
          
          <div className="navbar-links">
            <Link
              href="/"
              className={`nav-link ${pathname === "/" ? "nav-link-active" : ""}`}
            >
              <svg className="nav-link-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Dashboard
            </Link>
            <Link
              href="/analytics"
              className={`nav-link ${pathname === "/analytics" ? "nav-link-active" : ""}`}
            >
              <svg className="nav-link-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Analytics
            </Link>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              <span className="theme-toggle-icon theme-toggle-sun" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="4" strokeWidth="1.5" />
                  <path strokeWidth="1.5" strokeLinecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              </span>
              <span className="theme-toggle-icon theme-toggle-moon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21 14.5a8.5 8.5 0 11-11.5-11.5 7 7 0 0011.5 11.5z" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
