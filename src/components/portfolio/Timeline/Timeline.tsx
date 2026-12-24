import { portfolio } from "@/data/portfolio";
import "./Timeline.css";

export function Timeline() {
  return (
    <section className="section-band split-section" id="experience">
      <div>
        <h2 className="section-label">{portfolio.copy.timeline.title}</h2>
        <p className="section-sub">{portfolio.copy.timeline.subtitle}</p>
      </div>

      <ol className="timeline-list">
        {portfolio.timeline.map((item) => (
          <li key={item.title}>
            <span className="timeline-when">{item.when}</span>

            <div>
              <h3 className="timeline-title">{item.title}</h3>

              <p className="timeline-org">{item.organization}</p>

              {item.description ? (
                <p className="timeline-org">{item.description}</p>
              ) : null}

              {item.includePRLinks && portfolio.openSource.length > 0 ? (
                <div className="timeline-prs">
                  {portfolio.openSource.map((pr) => (
                    <a
                      key={pr.href}
                      href={pr.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {pr.repoName} #{pr.prNumber}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Timeline;
