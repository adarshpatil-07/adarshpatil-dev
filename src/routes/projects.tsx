import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CompactProjectCard } from "@/components/portfolio/CompactProjectCard/CompactProjectCard";
import { Footer } from "@/components/portfolio/Footer/Footer";
import { Header } from "@/components/portfolio/Header/Header";
import { ArrowLeftIcon } from "@/components/portfolio/SocialIcons/SocialIcons";
import { portfolio } from "@/data/portfolio";
import "@/components/portfolio/Projects/Projects.css";

export const Route = createFileRoute("/projects")({
  head: () => {
    const title = `Projects | ${portfolio.name}`;
    const description = `Explore engineering projects and experiments built by ${portfolio.name}, covering full-stack web applications and AI/ML systems.`;
    const url = `${portfolio.siteUrl}/projects`;
    const image = `${portfolio.siteUrl}/og-image.png`;

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:site_name", content: portfolio.name },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        { property: "og:image", content: image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: `Projects by ${portfolio.name}` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ProjectsPage,
});

function ProjectsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const [activeCategory, setActiveCategory] = useState("All");

  const visibleProjects = useMemo(
    () =>
      activeCategory === "All"
        ? portfolio.projects
        : portfolio.projects.filter((project) => project.categories.includes(activeCategory)),
    [activeCategory],
  );

  return (
    <>
      <Header />
      <main id="top" className="subpage-main">
        <div className="wrap">
          <Link to="/" className="back-link">
            <ArrowLeftIcon />
            <span>{portfolio.copy.projects.backHomeLabel}</span>
          </Link>

          <h1 className="subpage-title">{portfolio.copy.projects.archiveTitle}</h1>
          <p className="subpage-desc">{portfolio.copy.projects.archiveDescription}</p>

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

          <div className="archive-grid">
            {visibleProjects.length === 0 ? (
              <p className="section-sub">{portfolio.copy.projects.emptyCategoryMessage}</p>
            ) : (
              visibleProjects.map((project, index) => (
                <CompactProjectCard
                  key={project.title}
                  project={project}
                  priority={index === 0}
                />
              ))
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
