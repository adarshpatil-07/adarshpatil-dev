import { portfolio } from "@/data/portfolio";
import "./About.css";

export function About() {
  const { copy, about, projects, openSource } = portfolio;

  const [lineOne, lineTwo] = copy.about.headingLines;

  const mergedPrs = openSource.filter(
    (pr) => pr.mergeStatus === "Merged"
  ).length;

  return (
    <section className="section-band about-section" id="about">

      {/* Introduction */}
      <div className="about-intro">
        <div className="about-intro-content">
          <h2 className="section-label">
            {copy.about.title}
          </h2>

          <p className="about-headline">
            {lineOne}
            <br />
            {lineTwo}
          </p>

          <p className="about-summary">
            {copy.about.summary}
          </p>
        </div>

        {/* Current activity */}
        <aside
          className="about-now"
          aria-labelledby="about-now-title"
        >
          <h3
            className="about-block-title"
            id="about-now-title"
          >
            {copy.about.nowTitle}
          </h3>

          <dl className="about-now-list">
            {about.now.map((item) => (
              <div
                className="about-now-item"
                key={item.label}
              >
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      {/* Statistics */}
      <ul
        className="about-stats"
        aria-label="Portfolio statistics"
      >
        <li className="about-stat">
          <strong>{projects.length}+</strong>
          <span>{copy.about.statLabels.projects}</span>
        </li>

        <li className="about-stat">
          <strong>{mergedPrs}+</strong>
          <span>{copy.about.statLabels.mergedPrs}</span>
        </li>

        <li className="about-stat">
          <strong>3+</strong>
          <span>Hackathons Participated</span>
        </li>
      </ul>

      {/* Areas of focus */}
      <div className="about-do">
        <div className="about-subsection-heading">
          <h3 className="about-block-title">
            {copy.about.focusTitle}
          </h3>
        </div>

        <ol className="about-focus-list">
          {about.focusAreas.map((area, index) => (
            <li
              className="about-focus-item"
              key={area.title}
            >
              <span
                className="about-item-number"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="about-focus-content">
                <h4>{area.title}</h4>

                <p>{area.description}</p>

                {area.tags.length > 0 && (
                  <ul
                    className="about-chips"
                    aria-label={`${area.title} tags`}
                  >
                    {area.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Interests */}
      <div className="about-beyond">
        <div className="about-subsection-heading">
          <h3 className="about-block-title">
            {copy.about.interestsTitle}
          </h3>
        </div>

        <ul className="about-interest-list">
          {about.interests.map((interest, index) => (
            <li
              className="about-interest-item"
              key={interest.title}
            >
              <span
                className="about-item-number"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="about-interest-content">
                <h4>{interest.title}</h4>

                <p>{interest.description}</p>

                {interest.href && interest.projectLabel && (
                  <a
                    className="about-interest-link"
                    href={interest.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {interest.projectLabel} →
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

    </section>
  );
}

export default About;