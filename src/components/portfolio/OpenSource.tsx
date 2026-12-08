
import { useState } from "react";
import { portfolio } from "@/data/portfolio";
import { ArrowRightIcon } from "@/components/portfolio/SocialIcons";

export function OpenSource() {
  const mergedPrCount = portfolio.openSource.length;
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
      <style>{`
        .os-section {
          display: flex;
          flex-direction: column;
          gap: 0;
          color: var(--foreground, inherit);
        }

        .os-heading {
          margin-bottom: 30px;
        }

        .os-eyebrow {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 24px;
          color: var(--muted-foreground, #999);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }

        .os-eyebrow::after {
          content: "";
          height: 1px;
          flex: 1;
          background: currentColor;
          opacity: 0.35;
        }

        .os-title {
          margin: 0;
          font-family: inherit;
          font-size: clamp(2.5rem, 6vw, 4.5rem);
          font-weight: 600;
          line-height: 1.08;
          letter-spacing: -0.045em;
        }

        .os-subtitle {
          max-width: 760px;
          margin: 16px 0 0;
          color: var(--muted-foreground, #999);
          font-size: clamp(14px, 1.5vw, 18px);
          line-height: 1.7;
        }

        .os-github-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          width: fit-content;
          margin-top: 20px;
          color: inherit;
          font-size: 14px;
          text-decoration: none;
          transition: opacity 0.2s ease;
        }

        .os-github-link:hover,
        .os-pr-link:hover,
        .os-all-link:hover {
          opacity: 0.65;
        }

        .os-github-link svg,
        .os-pr-link svg,
        .os-all-link svg {
          width: 15px;
          height: 15px;
        }

        .os-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          margin: 18px 0 32px;
          padding: 0 0 24px;
          border-bottom: 1px solid var(--border, rgba(128,128,128,0.3));
        }

        .os-stat {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 0 24px;
        }

        .os-stat:first-child {
          padding-left: 0;
        }

        .os-stat:not(:last-child) {
          border-right: 1px solid var(--border, rgba(128,128,128,0.3));
        }

        .os-stat-number {
          font-family: inherit;
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 600;
          line-height: 1.1;
          letter-spacing: -0.04em;
        }

        .os-stat-label {
          color: var(--muted-foreground, #999);
          font-size: 13px;
          letter-spacing: 0.04em;
        }

        .os-contributions {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .os-contributions-heading {
          margin-bottom: 16px;
          color: var(--muted-foreground, #999);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
        }

        .os-pr-list {
          display: flex;
          flex-direction: column;
        }

        .os-pr {
          position: relative;
          padding: 20px 0;
          border-bottom: 1px solid var(--border, rgba(128,128,128,0.3));
        }

        .os-pr:first-child {
          border-top: 1px solid var(--border, rgba(128,128,128,0.3));
        }

        .os-pr-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .os-pr-heading {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          min-width: 0;
        }

        .os-pr-repo {
          margin: 0;
          font-size: clamp(17px, 2vw, 21px);
          font-weight: 600;
          letter-spacing: -0.025em;
          overflow-wrap: anywhere;
        }

        .os-merged {
          flex-shrink: 0;
          padding: 3px 11px;
          border: 1px solid var(--border, rgba(128,128,128,0.5));
          border-radius: 999px;
          color: var(--foreground, inherit);
          font-size: 11px;
          font-weight: 500;
        }

        .os-toggle {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          padding: 0;
          border: 0;
          border-radius: 50%;
          background: transparent;
          color: inherit;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .os-toggle:hover {
          background: var(--muted, rgba(128,128,128,0.12));
        }

        .os-chevron {
          width: 19px;
          height: 19px;
          transition: transform 0.25s ease;
        }

        .os-chevron.is-expanded {
          transform: rotate(180deg);
        }

        .os-pr-details {
          display: grid;
          grid-template-rows: 1fr;
          opacity: 1;
          transition: opacity 0.2s ease;
        }

        .os-pr-details.is-collapsed {
          display: none;
        }

        .os-pr-description {
          margin: 8px 0 0;
          color: var(--muted-foreground, #999);
          font-size: 15px;
          line-height: 1.7;
        }

        .os-pr-footer {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: 16px;
        }

        .os-pr-number {
          color: var(--muted-foreground, #999);
          font-size: 13px;
          font-variant-numeric: tabular-nums;
        }

        .os-pr-divider {
          width: 1px;
          height: 20px;
          background: var(--border, rgba(128,128,128,0.4));
        }

        .os-pr-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: inherit;
          font-size: 13px;
          text-decoration: none;
          transition: opacity 0.2s ease;
        }

        .os-all-contributions {
          margin-top: 22px;
        }

        .os-all-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: var(--muted-foreground, #999);
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-decoration: none;
          text-transform: uppercase;
          transition: opacity 0.2s ease;
        }

        @media (max-width: 640px) {
          .os-heading {
            margin-bottom: 24px;
          }

          .os-eyebrow {
            margin-bottom: 18px;
            font-size: 10px;
            gap: 12px;
          }

          .os-title {
            font-size: clamp(2.2rem, 10vw, 3.2rem);
          }

          .os-subtitle {
            margin-top: 12px;
            font-size: 14px;
            line-height: 1.65;
          }

          .os-stats {
            margin-top: 12px;
            margin-bottom: 26px;
            padding-bottom: 20px;
          }

          .os-stat {
            padding: 0 10px;
          }

          .os-stat-number {
            font-size: clamp(1.65rem, 7vw, 2.2rem);
          }

          .os-stat-label {
            font-size: 10px;
            line-height: 1.4;
          }

          .os-pr {
            padding: 17px 0;
          }

          .os-pr-heading {
            gap: 8px;
          }

          .os-pr-repo {
            font-size: 16px;
          }

          .os-merged {
            padding: 2px 8px;
            font-size: 10px;
          }

          .os-pr-description {
            font-size: 13px;
            line-height: 1.65;
          }

          .os-pr-footer {
            gap: 11px;
            margin-top: 13px;
          }

          .os-pr-number,
          .os-pr-link {
            font-size: 12px;
          }

          .os-toggle {
            width: 32px;
            height: 32px;
          }

          .os-all-link {
            font-size: 10px;
          }
        }

        @media (max-width: 360px) {
          .os-stat {
            padding: 0 7px;
          }

          .os-stat-number {
            font-size: 1.5rem;
          }

          .os-stat-label {
            font-size: 9px;
          }

          .os-pr-footer {
            gap: 8px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .os-section *,
          .os-section *::before,
          .os-section *::after {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* Section heading */}
      <div className="os-heading">
        <div className="os-eyebrow">
          <span>Open Source Contributions</span>
        </div>

        <h2 className="os-title">
          Building in the open.
        </h2>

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
            <span className="os-stat-number">
              {String(stat.value).padStart(2, "0")} +
            </span>

            <span className="os-stat-label">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Contributions */}
      <div className="os-contributions">
        <h3 className="os-contributions-heading">
          Selected Contributions
        </h3>

        <div className="os-pr-list">
          {portfolio.openSource.map((pr) => {
            const isExpanded = expandedPrs.has(pr.href);

            return (
              <article className="os-pr" key={pr.href}>
                {/* Always visible header */}
                <div className="os-pr-header">
                  <div className="os-pr-heading">
                    <h4 className="os-pr-repo">
                      {pr.repoName}
                    </h4>

                    <span className="os-merged">
                      Merged
                    </span>
                  </div>

                  <button
                    type="button"
                    className="os-toggle"
                    onClick={() => togglePr(pr.href)}
                    aria-expanded={isExpanded}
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
                  className={`os-pr-details ${
                    isExpanded ? "is-expanded" : "is-collapsed"
                  }`}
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

                  <span
                    className="os-pr-divider"
                    aria-hidden="true"
                  />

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