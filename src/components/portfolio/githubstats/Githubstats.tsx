
import { portfolio } from "@/data/portfolio";
import "./Githubstats.css";

export function Githubstats() {
  const { username, profileBaseUrl } = portfolio.githubStats;
  const profileUrl = `${profileBaseUrl}/${username}`;

  return (
    <section className="section-band github-stats-section" id="github-stats">
      <div className="gh-heading">
        <div className="gh-eyebrow">
          {portfolio.copy.githubStats.title}
        </div>

        <p className="gh-subtitle">
          {portfolio.copy.githubStats.subtitle}
        </p>
      </div>

      <div className="gh-content">
        <a
          className="gh-card-link"
          href={`https://gitshine.com/stats/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${username}'s GitHub statistics on GitShine`}
        >
          <img
            className="gh-card-image"
            src={`https://gitshine.com/card/${username}?theme=transparent`}
            alt={`${username}'s GitHub statistics`}
            loading="lazy"
          />
        </a>

        <div className="gh-footer">
          <span className="gh-updated">
            GitHub statistics
          </span>

          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gh-profile-link"
          >
            GitHub Profile ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default Githubstats;
