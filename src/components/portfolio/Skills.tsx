import { portfolio } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="site-section" style={{ paddingTop: 0 }}>
      <div className="section-inner">
        <h2 className="section-title">{portfolio.copy.skills.title}</h2>
        <p className="section-subtitle">{portfolio.copy.skills.subtitle}</p>

        {portfolio.skills.map((group) => (
          <div className="skills-row" key={group.title}>
            <h3>{group.title}</h3>

            <div className="chips">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}

        <div className="github-activity">
          <a className="ul" href={portfolio.githubUrl} target="_blank" rel="noopener">
            {portfolio.copy.skills.githubActivityLabel}: {portfolio.githubUsername}
          </a>

          <a
            className="github-card-link"
            href={portfolio.githubStatsUrl}
            target="_blank"
            rel="noopener"
          >
            <img
              className="github-card-image"
              src={portfolio.githubStatsImageUrl}
              alt={portfolio.copy.skills.githubStatsAlt}
              loading="lazy"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
