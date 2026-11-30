import { Link } from "@tanstack/react-router";
import { portfolio } from "@/data/portfolio";
import { SnowCanvas } from "./SnowCanvas";

const heroSocials = portfolio.socials.filter((social) => social.type !== "email");

export function Hero() {
  return (
    <section id="top" className="hero" aria-label={portfolio.copy.hero.sectionLabel}>
      <img className="hero-bg" alt="" src={portfolio.heroBackground} />
      <SnowCanvas />
      <div className="hero-wrap">
        <div>
          <p className="hero-badge anim-fade">
            <i aria-hidden="true" />
            {portfolio.hero.availability}
          </p>
          <h1>
            {portfolio.hero.headline.map((line) => (
              <span className="hero-line" key={line}>
                <span>{line}</span>
              </span>
            ))}
          </h1>
          <p className="hero-role anim-fade">{portfolio.role}</p>
          <div className="hero-buttons anim-fade">
            <a
              className="site-button site-button-light"
              href={portfolio.resumeHref}
              target="_blank"
              rel="noopener"
            >
              {portfolio.copy.hero.resumeLabel}
            </a>
            <a className="site-button site-button-outline" href="#open-source">
              {portfolio.copy.hero.openSourceLabel}
            </a>
            <Link className="site-button site-button-red" to="/contact">
              {portfolio.copy.hero.contactLabel}
            </Link>
          </div>
          <p className="hero-socials anim-fade">
            {heroSocials.map((social) =>
              social ? (
                <a
                  className="ul"
                  href={social.href}
                  key={social.type}
                  target="_blank"
                  rel="noopener"
                >
                  {social.label}
                </a>
              ) : null,
            )}
          </p>
        </div>
        <div className="hero-photo">
          <img
            src={portfolio.profileImage}
            alt={portfolio.copy.hero.profileImageAlt}
            width={320}
            height={400}
            fetchPriority="high"
          />
          <span className="hero-seal" aria-hidden="true">
            作
          </span>
        </div>
      </div>
    </section>
  );
}
