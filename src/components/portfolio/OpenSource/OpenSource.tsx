
import { useState } from "react";
import { portfolio } from "@/data/portfolio";
import { ArrowRightIcon } from "@/components/portfolio/SocialIcons/SocialIcons";
import "./OpenSource.css";

export function OpenSource() {
  const mergedPrCount = portfolio.openSource.filter(
    (item) => item.mergeStatus === "Merged"
  ).length;

  const repoCount = new Set(
    portfolio.openSource.map((item) => item.repoName)
  ).size;

  const projectCount = portfolio.projects.length;

  // First PR expanded by default
  const [expandedPrs, setExpandedPrs] = useState<Set<string>>(
    () =>
      new Set(
        portfolio.openSource[0] ? [portfolio.openSource[0].href] : []
      )
  );

  const togglePr = (href: string) => {
    setExpandedPrs((previous) => {
      const next = new Set(previous);

      if (next.has(href)) {
        next.delete(href);
      } else {
        next.add(href);
      }

      return next;
    });
  };

  const stats = [
    {
      value: mergedPrCount,
      label: portfolio.copy.openSource.statLabels.mergedPrs,
    },
    {
      value: repoCount,
      label: portfolio.copy.openSource.statLabels.repositories,
    },
    {
      value: projectCount,
      label: portfolio.copy.openSource.statLabels.projects,
    },
  ];

  return (
    <section className="section-band os-section" id="opensource">
      {/* Section heading */}
      <div className="os-heading">
        <div className="os-eyebrow">
          <span>Open Source Contributions</span>
        </div>

        <h2 className="os-title">Building in the open.</h2>

        <p className="os-subtitle">
          {portfolio.copy.openSource.description}
        </p>

        <a
          className="os-github-link"
          href={portfolio.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{portfolio.copy.openSource.ctaLabel}</span>
          <ArrowRightIcon />
        </a>
      </div>

      {/* Statistics */}
      <div className="os-stats">
        {stats.map((stat) => (
          <div className="os-stat" key={stat.label}>
            <span className="os-stat-number">{stat.value}+</span>

            <span className="os-stat-label">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Contributions */}
      <div className="os-contributions">
        <h3 className="os-contributions-heading">
          Selected Contributions
        </h3>

        <div className="os-pr-list">
          {portfolio.openSource.map((pr, index) => {
            const isExpanded = expandedPrs.has(pr.href);
            const detailsId = `os-pr-details-${index}`;

            return (
              <article className="os-pr" key={pr.href}>
                {/* Always visible header */}
                <div className="os-pr-header">
                  <div className="os-pr-heading">
                    <h4 className="os-pr-repo">{pr.repoName}</h4>

                    {pr.mergeStatus === "Merged" && (
                      <span className="os-merged">Merged</span>
                    )}
                  </div>

                  <button
                    type="button"
                    className="os-toggle"
                    onClick={() => togglePr(pr.href)}
                    aria-expanded={isExpanded}
                    aria-controls={detailsId}
                    aria-label={
                      isExpanded
                        ? `Hide details for ${pr.repoName}`
                        : `Show details for ${pr.repoName}`
                    }
                  >
                    <svg
                      className={`os-chevron ${
                        isExpanded ? "is-expanded" : ""
                      }`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </div>

                {/* Expandable details */}
                <div
                  id={detailsId}
                  className={`os-pr-details ${
                    isExpanded ? "is-expanded" : "is-collapsed"
                  }`}
                  hidden={!isExpanded}
                >
                  <p className="os-pr-description">
                    {pr.contribution}
                  </p>
                </div>

                {/* Always visible PR link */}
                <div className="os-pr-footer">
                  <span className="os-pr-number">
                    PR #{pr.prNumber}
                  </span>

                  <span className="os-pr-divider" aria-hidden="true" />

                  <a
                    className="os-pr-link"
                    href={pr.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>
                      {portfolio.copy.openSource.viewPrLabel}
                    </span>
                    <ArrowRightIcon />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* All contributions link */}
      <div className="os-all-contributions">
        <a
          className="os-all-link"
          href={portfolio.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>View all contributions on GitHub</span>
          <ArrowRightIcon />
        </a>
      </div>
    </section>
  );
}

export default OpenSource;
