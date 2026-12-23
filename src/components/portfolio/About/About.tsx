import { portfolio } from "@/data/portfolio";
import "./About.css";

export function About() {
  const { copy, about, location, status, projects, openSource } = portfolio;
  const [lineOne, lineTwo] = copy.about.headingLines;
  const mergedPrs = openSource.filter((pr) => pr.mergeStatus === "Merged").length;

  return (
    <section className="section-band about-section" id="about">
      <div className="about-intro">
        <h2 className="section-label">{copy.about.title}</h2>
        <p className="about-headline">
          {lineOne}
          <br />
          {lineTwo}
        </p>
        <p className="about-summary">{copy.about.summary}</p>
        <ul className="about-tags" aria-label={copy.about.tagsLabel}>
          <li>{location}</li>
          <li>{status}</li>
        </ul>
      </div>

      <aside className="about-now" aria-labelledby="about-now-title">
        <h3 className="about-block-title" id="about-now-title">
          {copy.about.nowTitle}
        </h3>
        <dl className="about-now-list">
          {about.now.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
        <ul className="about-stats">
          <li>
            <strong>{projects.length}</strong>
            <span>{copy.about.statLabels.projects}</span>
          </li>
          <li>
            <strong>{mergedPrs}</strong>
            <span>{copy.about.statLabels.mergedPrs}</span>
          </li>
        </ul>
      </aside>

      <div className="about-do">
        <h3 className="about-block-title">{copy.about.focusTitle}</h3>
        <ul className="about-grid">
          {about.focusAreas.map((area) => (
            <li className="about-card" key={area.title}>
              <h4>{area.title}</h4>
              <p>{area.description}</p>
              <ul className="about-chips">
                {area.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      <div className="about-beyond">
        <h3 className="about-block-title">{copy.about.interestsTitle}</h3>
        <ul className="about-grid">
          {about.interests.map((interest) => (
            <li className="about-tile" key={interest.title}>
              <h4>{interest.title}</h4>
              <p>{interest.description}</p>
              {interest.href && interest.projectLabel ? (
                <a href={interest.href} target="_blank" rel="noopener noreferrer">
                  {interest.projectLabel} →
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default About;