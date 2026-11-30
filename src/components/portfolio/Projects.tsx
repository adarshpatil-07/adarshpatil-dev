import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { portfolio } from "@/data/portfolio";

const selectedProjects = portfolio.projects
  .filter((project) => project.featuredOrder !== undefined)
  .sort((left, right) => (left.featuredOrder ?? 0) - (right.featuredOrder ?? 0));

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const panels = Array.from(grid.querySelectorAll<HTMLElement>(".project-reveal:not([hidden])"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      panels.forEach((panel) => panel.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    panels.forEach((panel) => {
      panel.classList.remove("is-visible");
      observer.observe(panel);
    });
    return () => observer.disconnect();
  }, [activeFilter]);

  return (
    <section id="projects" className="site-section" style={{ paddingTop: 0 }}>
      <div className="section-inner">
        <h2 className="section-title">
          {portfolio.copy.projects.title}
          <span className="section-jp" lang="ja">
            {portfolio.copy.projects.titleJapanese}
          </span>
        </h2>
        <p className="section-subtitle">{portfolio.copy.projects.subtitle}</p>
        <div className="project-tabs" role="group" aria-label={portfolio.copy.projects.filterLabel}>
          {portfolio.copy.projects.filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              aria-pressed={activeFilter === filter.value}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <div className="project-grid" ref={gridRef}>
          {selectedProjects.map((project) => {
            const visible = activeFilter === "all" || project.categories.includes(activeFilter);
            return (
              <div
                className={`project-reveal ${project.width ?? ""}`}
                hidden={!visible}
                key={project.title}
              >
                <article className="project-panel">
                  <img
                    src={project.image}
                    alt={`${project.title} ${portfolio.copy.projects.imageAltSuffix}`}
                    loading="lazy"
                  />
                  <div className="project-caption">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <small>{project.featuredStack ?? project.tags.join(", ")}</small>
                    {project.href ? (
                      <a className="ul" href={project.href} target="_blank" rel="noopener">
                        {portfolio.copy.projects.viewProjectLabel}
                      </a>
                    ) : null}
                    {project.sourceHref ? (
                      <a className="ul" href={project.sourceHref} target="_blank" rel="noopener">
                        {portfolio.copy.projects.sourceLabel}
                      </a>
                    ) : null}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
        <p className="section-note">
          <Link className="ul" to="/projects">
            {portfolio.copy.projects.allProjectsLabel}
          </Link>
        </p>
      </div>
    </section>
  );
}
