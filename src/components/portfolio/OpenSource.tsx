import { portfolio } from "@/data/portfolio";

export function OpenSource() {
  return (
    <section id="open-source" className="site-section" style={{ paddingTop: 0 }}>
      <div className="section-inner">
        <h2 className="section-title">Open source</h2>
        <p className="section-subtitle">
          Contributions to open-source software and projects.
        </p>

        {portfolio.openSource.length > 0 ? (
          portfolio.openSource.map((contribution) => (
            <article
              key={contribution.href}
              className="open-source-card"
            >
              <b>Merged</b>
              <div>
                <h3>{contribution.title}</h3>
                <p>{contribution.description}</p>
                <p>{contribution.contribution}</p>
              </div>

              <a
                className="site-button open-source-link"
                href={contribution.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                View pull request
              </a>
            </article>
          ))
        ) : (
          <p className="section-note">View all on GitHub </p>
        )}
      </div>
    </section>
  );
}
