
import { useCallback, useEffect, useMemo, useState } from "react";
import { portfolio } from "@/data/portfolio";
import "./Githubstats.css";

const API = "https://api.github.com";
const REFRESH_INTERVAL = 15 * 60 * 1000;

function formatNumber(value = 0) {
  return new Intl.NumberFormat("en").format(value);
}

function ActivityGrid({ events }) {
  const days = useMemo(() => {
    const counts = {};

    events.forEach((event) => {
      const date = event.created_at.slice(0, 10);
      counts[date] = (counts[date] || 0) + 1;
    });

    const today = new Date();
    const end = new Date(
      Date.UTC(
        today.getUTCFullYear(),
        today.getUTCMonth(),
        today.getUTCDate()
      )
    );

    return Array.from({ length: 84 }, (_, index) => {
      const date = new Date(end);
      date.setUTCDate(end.getUTCDate() - (83 - index));

      const key = date.toISOString().slice(0, 10);
      const count = counts[key] || 0;

      return {
        key,
        count,
        level:
          count === 0 ? 0 :
          count === 1 ? 1 :
          count <= 3 ? 2 :
          count <= 5 ? 3 : 4,
      };
    });
  }, [events]);

  const total = days.reduce((sum, day) => sum + day.count, 0);
  const activeDays = days.filter((day) => day.count > 0).length;

  return (
    <div className="gh-calendar">
      <div className="gh-calendar-grid">
        {days.map((day) => (
          <span
            key={day.key}
            className={`gh-day gh-level-${day.level}`}
            title={`${day.count} public events on ${day.key}`}
            aria-label={`${day.count} public events on ${day.key}`}
          />
        ))}
      </div>

      <div className="gh-calendar-footer">
        <span>{activeDays} active days</span>

        <div className="gh-legend">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <span
              key={level}
              className={`gh-day gh-level-${level}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}

export function Githubstats() {
  const { githubStats } = portfolio;
  const { username, profileBaseUrl } = githubStats;

  const [user, setUser] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  const profileUrl = `${profileBaseUrl}/${username}`;

  const fetchStats = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    setError("");

    try {
      const headers = {
        Accept: "application/vnd.github+json",
      };

      const [userResponse, eventsResponse] = await Promise.all([
        fetch(`${API}/users/${encodeURIComponent(username)}`, {
          headers,
        }),
        fetch(
          `${API}/users/${encodeURIComponent(username)}/events/public?per_page=100`,
          { headers }
        ),
      ]);

      if (!userResponse.ok) {
        throw new Error(
          userResponse.status === 403
            ? "GitHub API rate limit reached."
            : "Unable to load GitHub profile."
        );
      }

      if (!eventsResponse.ok) {
        throw new Error("Unable to load GitHub activity.");
      }

      const [userData, eventData] = await Promise.all([
        userResponse.json(),
        eventsResponse.json(),
      ]);

      setUser(userData);
      setEvents(Array.isArray(eventData) ? eventData : []);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err.message || "Something went wrong.");

      if (!silent) {
        setUser(null);
        setEvents([]);
      }
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    fetchStats();

    const interval = setInterval(
      () => fetchStats(true),
      REFRESH_INTERVAL
    );

    return () => clearInterval(interval);
  }, [fetchStats]);

  const totalActivity = events.length;

  return (
    <section
      className="section-band split-section github-stats-section"
      id="github-stats"
    >
      <div>
        <h2 className="section-label">
          {portfolio.copy.githubStats.title}
        </h2>
        <p className="section-sub">
          {portfolio.copy.githubStats.subtitle}
        </p>
      </div>

      <div className="gh-card">

        {/* Profile */}
        <div className="gh-card-header">
          <div className="gh-profile">
            <img
              className="gh-avatar"
              src={`https://github.com/${encodeURIComponent(username)}.png?size=96`}
              alt={`${username}'s avatar`}
              loading="lazy"
            />

            <div className="gh-profile-info">
              <h3>{user?.name || username}</h3>

              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                @{username}
              </a>
            </div>
          </div>

          <div className="gh-total">
            <strong>
              {loading && !user
                ? "—"
                : formatNumber(totalActivity)}
            </strong>
            <span>public events</span>
          </div>
        </div>

        {/* Activity Calendar */}
        {error && (
          <div className="gh-error" role="alert">
            {error}
            <button onClick={() => fetchStats()}>
              Retry
            </button>
          </div>
        )}

        {loading && !user ? (
          <div className="gh-loading">
            Loading activity...
          </div>
        ) : (
          <ActivityGrid events={events} />
        )}

        {/* Statistics */}
        <div className="gh-stats-footer">
          <div className="gh-stat">
            <strong>
              {loading && !user ? "—" : formatNumber(user?.public_repos)}
            </strong>
            <span>Repositories</span>
          </div>

          <div className="gh-stat">
            <strong>
              {loading && !user ? "—" : formatNumber(user?.followers)}
            </strong>
            <span>Followers</span>
          </div>

          <div className="gh-stat">
            <strong>
              {loading && !user ? "—" : formatNumber(user?.following)}
            </strong>
            <span>Following</span>
          </div>

          <div className="gh-stat">
            <strong>{formatNumber(totalActivity)}</strong>
            <span>Events fetched</span>
          </div>
        </div>

        {/* Card Footer */}
        <div className="gh-card-footer">
          <span>
            {lastUpdated
              ? `Updated ${lastUpdated.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}`
              : "Waiting for data"}
          </span>

          <button
            className="gh-refresh"
            onClick={() => fetchStats()}
            disabled={loading}
            aria-label="Refresh GitHub statistics"
          >
            ↻ Refresh
          </button>

          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub Profile ↗
          </a>
        </div>

      </div>
    </section>
  );
}

export default Githubstats;
