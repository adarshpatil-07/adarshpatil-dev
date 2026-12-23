import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { portfolio } from "@/data/portfolio";
import {
  ArrowRightIcon,
  ExternalIcon,
  SocialIcon,
} from "@/components/portfolio/SocialIcons/SocialIcons";
import "./Projects.css";

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleProjects = useMemo(() => {
    if (activeCategory === "All") {
      return portfolio.projects
        .filter((project) => project.featuredOrder !== undefined)
        .sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0))
        .slice(0, 3);
    }
    return portfolio.projects.filter((project) => project.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section className="section-band" id="projects">
      <div className="projects-head">
        <h2 className="section-label">{portfolio.copy.projects.title}</h2>
        <Link className="view-all-link" to="/projects">
          <span>{portfolio.copy.projects.allProjectsLabel}</span>
          <ArrowRightIcon />
        </Link>
      </div>

      <p className="section-sub">{portfolio.copy.projects.subtitle}</p>

      <div
        className="filter-chips"
        role="group"
        aria-label={portfolio.copy.projects.filterLabel}
      >
        {portfolio.copy.projects.filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className="chip-btn"
            aria-pressed={activeCategory === filter.value}
            onClick={() => setActiveCategory(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="projects-list">
        {visibleProjects.length === 0 ? (
          <p className="section-sub">{portfolio.copy.projects.emptyCategoryMessage}</p>
        ) : (
          visibleProjects.map((project, index) => {
            const primaryHref = project.href ?? project.sourceHref;
            const showSeparateSource =
              Boolean(project.sourceHref) && project.sourceHref !== project.href;

            return (
              <article className="project-row" key={project.title}>
                <div className="project-thumb-wrap">
                  <img
                    className="project-thumb"
                    src={project.image}
                    alt={`${project.title} ${portfolio.copy.projects.imageAltSuffix}`}
                    width={360}
                    height={220}
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : undefined}
                  />
                </div>

                <div className="project-row-body">
                  <h3 className="project-row-title">
                    {primaryHref ? (
                      <a href={primaryHref} target="_blank" rel="noopener noreferrer">
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <p className="project-row-desc">{project.description}</p>
                  <div className="project-row-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="project-row-actions">
                  {primaryHref ? (
                    <a
                      className="ext-btn"
                      href={primaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${portfolio.copy.projects.viewProjectLabel}: ${project.title}`}
                      title={portfolio.copy.projects.viewProjectLabel}
                    >
                      <ExternalIcon />
                    </a>
                  ) : null}

                  {showSeparateSource && project.sourceHref ? (
                    <a
                      className="ext-btn"
                      href={project.sourceHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${portfolio.copy.projects.sourceLabel}: ${project.title}`}
                      title={portfolio.copy.projects.sourceLabel}
                    >
                      <SocialIcon type="github" />
                    </a>
                  ) : null}
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
