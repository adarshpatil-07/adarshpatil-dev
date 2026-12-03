import { portfolio } from "@/data/portfolio";
import { ArrowRightIcon } from "@/components/portfolio/SocialIcons";

export function OpenSource() {
  const mergedPrCount = portfolio.openSource.length;
  const repoCount = new Set(portfolio.openSource.map((item) => item.repoName)).size;
  const projectCount = portfolio.projects.length;

  return (
    <section className="section-band contrib-section" id="opensource">
      <div>
        <h2 className="section-label">{portfolio.copy.openSource.title}</h2>
        <p className="section-sub">{portfolio.copy.openSource.subtitle}</p>
      </div>

      <div className="contrib-copy">
        <p>{portfolio.copy.openSource.description}</p>
        <a
          className="pill"
          href={portfolio.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{portfolio.copy.openSource.ctaLabel}</span>
          <ArrowRightIcon />
        </a>
      </div>

      <div className="contrib-box">
        <div className="contrib-stats">
          <div>
            <b>{mergedPrCount}</b>
            <span>{portfolio.copy.openSource.statLabels.mergedPrs}</span>
          </div>
          <div>
            <b>{repoCount}</b>
            <span>{portfolio.copy.openSource.statLabels.repositories}</span>
          </div>
          <div>
            <b>{projectCount}</b>
            <span>{portfolio.copy.openSource.statLabels.projects}</span>
          </div>
        </div>

        <div className="contrib-prs">
          {portfolio.openSource.map((pr) => (
            <div key={pr.href}>
              <b className="contrib-pr-title">
                {pr.repoName} #{pr.prNumber}
              </b>
              <small className="contrib-pr-note">{pr.contribution}</small>
              <a
                className="contrib-pr-link"
                href={pr.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{portfolio.copy.openSource.viewPrLabel}</span>
                <ArrowRightIcon />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
