import { portfolio } from "@/data/portfolio";
import { ArrowRightIcon } from "@/components/portfolio/SocialIcons";

export function Githubstats() {
  const { githubStats, copy } = portfolio;
  const { username, cardBaseUrl, profileBaseUrl, theme } = githubStats;

  const cardUrl = `${cardBaseUrl}/${username}?theme=${theme}`;
  const profileUrl = `${profileBaseUrl}/${username}`;

  return (
    <section className="section-band split-section github-stats-section" id="github-stats">
      <div>
        <h2 className="section-label">{copy.githubStats.title}</h2>
        <p className="section-sub">{copy.githubStats.subtitle}</p>
      </div>

      <div className="github-stats-card">
        <a className="github-stats-image-link" href={profileUrl} target="_blank" rel="noopener noreferrer">
          <img
            src={cardUrl}
            alt={copy.githubStats.imageAlt}
            loading="lazy"
          />
        </a>

        <a
          className="github-stats-profile-link"
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${copy.githubStats.linkLabel}: ${username}`}
        >
          <span>@{username}</span>
          <span>{copy.githubStats.linkLabel}</span>
          <ArrowRightIcon />
        </a>
      </div>
    </section>
  );
}

export default Githubstats;