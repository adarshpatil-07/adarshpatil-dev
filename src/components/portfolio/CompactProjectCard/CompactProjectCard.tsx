import { portfolio, type Project } from "@/data/portfolio";
import { ArrowRightIcon } from "@/components/portfolio/SocialIcons/SocialIcons";
import "./CompactProjectCard.css";

export function CompactProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  return (
    <article className="archive-card">
      <img
        className="archive-card-img"
        src={project.image}
        alt={`${project.title} ${portfolio.copy.projects.imageAltSuffix}`}
        width={1200}
        height={750}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
      />
      <div className="archive-card-body">
        <h2 className="archive-card-title">{project.title}</h2>
        <p className="archive-card-desc">{project.description}</p>
        <div className="archive-card-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="archive-card-links">
          {project.href ? (
            <a
              className="pill pill-solid"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{portfolio.copy.projects.viewProjectLabel}</span>
              <ArrowRightIcon />
            </a>
          ) : null}
          {project.sourceHref ? (
            <a
              className="pill"
              href={project.sourceHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{portfolio.copy.projects.sourceLabel}</span>
              <ArrowRightIcon />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
