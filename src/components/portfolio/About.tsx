import { portfolio } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="site-section">
      <div className="section-inner about-grid">
        <div>
          <h2 className="section-title">{portfolio.copy.about.title}</h2>
          <p className="about-lead">{portfolio.about.lead}</p>
        </div>
        <dl>
          {portfolio.about.details.map((detail) => (
            <div className="about-row" key={detail.title}>
              <dt>{detail.title}</dt>
              <dd>{detail.description}</dd>
            </div>
          ))}
          <div className="about-row">
            <dt>{portfolio.copy.about.interestsLabel}</dt>
            <dd className="chips">
              {portfolio.about.interests.map((interest) => (
                <span key={interest}>{interest}</span>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
