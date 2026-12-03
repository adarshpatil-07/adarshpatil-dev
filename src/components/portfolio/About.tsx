import { portfolio } from "@/data/portfolio";
import { AboutFactIcon } from "@/components/portfolio/SocialIcons";

export function About() {
  const [lineOne, lineTwo] = portfolio.copy.about.headingLines;

  return (
    <section className="section-band about-section" id="about">
      <div>
        <h2 className="section-label">{portfolio.copy.about.title}</h2>
        <p className="about-headline">
          {lineOne}
          <br />
          {lineTwo}
        </p>
        <p className="about-summary">{portfolio.copy.about.summary}</p>
      </div>

      <ul className="facts-list">
        {portfolio.aboutFacts.map((fact) => (
          <li key={fact.icon}>
            <AboutFactIcon icon={fact.icon} />
            <div>
              {fact.lines.map((line) => (
                <span className="fact-line" key={line.text}>
                  {line.text}
                  {line.boldSuffix ? <b>{line.boldSuffix}</b> : null}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
