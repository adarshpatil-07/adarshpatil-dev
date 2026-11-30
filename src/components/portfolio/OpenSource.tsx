
import { useState } from "react";
import { portfolio } from "@/data/portfolio";

export function OpenSource() {
  const [openPRs, setOpenPRs] = useState<string[]>(() =>
    portfolio.openSource[0] ? [portfolio.openSource[0].href] : [],
  );

  const togglePR = (href: string) => {
    setOpenPRs((current) =>
      current.includes(href)
        ? current.filter((item) => item !== href)
        : [...current, href],
    );
  };

  return (
    <section
      id="open-source"
      className="site-section"
      style={{ paddingTop: 0 }}
    >
      <div className="section-inner">
        <h2 className="section-title">{portfolio.copy.openSource.title}</h2>
        <p className="section-subtitle">
          {portfolio.copy.openSource.subtitle}
        </p>

        {portfolio.openSource.length > 0 && (
          <div className="open-source-list">
            {portfolio.openSource.map((pr) => {
              const isOpen = openPRs.includes(pr.href);

              return (
                <article className="open-source-card" key={pr.href}>
                  <div className="open-source-card-header">
                    <div className="open-source-card-heading">
                      <b>{pr.mergeStatus}</b>
                      <h3>{pr.title}</h3>
                    </div>

                    <button
                      type="button"
                      className="open-source-toggle"
                      onClick={() => togglePR(pr.href)}
                      aria-expanded={isOpen}
                      aria-label={
                        isOpen
                          ? portfolio.copy.openSource.collapseDetailsLabel
                          : portfolio.copy.openSource.expandDetailsLabel
                      }
                    >
                      <span aria-hidden="true">
                        {isOpen ? "⌃" : "⌄"}
                      </span>
                    </button>
                  </div>

                  {isOpen && (
                    <div className="open-source-details">
                      <p>{pr.description}</p>
                      <p>{pr.contribution}</p>

                      {pr.technologies.length > 0 && (
                        <div className="open-source-technologies">
                          {pr.technologies.map((technology) => (
                            <span key={technology}>{technology}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <a
                    className="site-button open-source-link"
                    href={pr.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {portfolio.copy.openSource.viewPullRequestLabel}
                  </a>
                </article>
              );
            })}
          </div>
        )}

        <p className="section-note">
          <a
            href={portfolio.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {portfolio.copy.openSource.viewAllLabel}
          </a>
        </p>
      </div>
    </section>
  );
}
