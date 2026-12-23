import { useEffect, useState, type MouseEvent } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { portfolio } from "@/data/portfolio";
import "./Header.css";

type ThemeMode = "dark" | "light";

export function Header() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = portfolio.copy.header.links.map((link) => link.id);

    const onScroll = () => {
      const y = window.scrollY + 140;
      let current = sectionIds[0] ?? "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= y) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  function toggleTheme() {
    const current: ThemeMode =
      document.documentElement.dataset["theme"] === "light" ? "light" : "dark";
    const next: ThemeMode = current === "dark" ? "light" : "dark";
    document.documentElement.dataset["theme"] = next;
    try {
      window.localStorage.setItem("theme", next);
    } catch {
      // Ignore storage errors in restricted contexts.
    }
  }

  function handleNavClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    setOpen(false);
    if (pathname !== "/") return;

    const target = document.getElementById(id);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
      window.history.pushState(null, "", `#${id}`);
    }
  }

  function isLinkActive(id: string) {
    if (pathname === "/projects") return id === "projects";
    if (pathname === "/contact") return id === "contact";
    return activeSection === id;
  }

  return (
    <header className="site-header">
      <div className="wrap site-header-bar">
        <Link
          className="site-logo"
          to="/"
          aria-label={portfolio.copy.header.homeAriaLabel}
          onClick={() => setOpen(false)}
        >
          {portfolio.initials}
        </Link>

        <nav
          id="site-navigation"
          className={`site-nav${open ? " is-open" : ""}`}
          aria-label={portfolio.copy.header.navigationLabel}
        >
          {portfolio.copy.header.links.map((link) => (
            <a
              key={link.id}
              href={pathname === "/" ? `#${link.id}` : `/#${link.id}`}
              className={isLinkActive(link.id) ? "is-active" : undefined}
              onClick={(event) => handleNavClick(event, link.id)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-tools">
          <button
            type="button"
            className="icon-btn"
            aria-label={portfolio.copy.header.themeToggleLabel}
            onClick={toggleTheme}
          >
            <svg
              className="theme-icon-sun"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg
              className="theme-icon-moon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </button>

          <button
            type="button"
            className="icon-btn menu-btn"
            aria-label={
              open ? portfolio.copy.header.menuCloseLabel : portfolio.copy.header.menuOpenLabel
            }
            aria-expanded={open}
            aria-controls="site-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
