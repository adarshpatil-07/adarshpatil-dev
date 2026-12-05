import { portfolio } from "@/data/portfolio"; // adjust to your actual path

export function Githubstats() {
  const { githubStats, copy } = portfolio;
  const { username, cardBaseUrl, profileBaseUrl, theme } = githubStats;

  const cardUrl = `${cardBaseUrl}/${username}?theme=${theme}`;
  const profileUrl = `${profileBaseUrl}/${username}`;

  return (
    <section id="github-stats" aria-labelledby="github-stats-title">
      <header>
        <h2 id="github-stats-title">{copy.githubStats.title}</h2>
        <p>{copy.githubStats.subtitle}</p>
      </header>

      <div className="github-stats-card" style={{ backgroundColor: "transparent" }}>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.githubStats.linkLabel}
        >
          <img
            src={cardUrl}
            alt={copy.githubStats.imageAlt}
            loading="lazy"
            style={{ clipPath: "inset(1px)" }}
          />
        </a>
      </div>
    </section>
  );
}

export default Githubstats;