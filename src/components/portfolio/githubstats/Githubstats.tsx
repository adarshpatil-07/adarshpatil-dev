import { useCallback, useEffect, useMemo, useState } from "react";
import { portfolio } from "@/data/portfolio";
import "./Githubstats.css";

const API = "https://api.github.com";
const REFRESH_INTERVAL = 15 * 60 * 1000;

function formatNumber(value = 0) {
  return new Intl.NumberFormat("en").format(value);
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function timeAgo(date) {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);

  if (seconds < 60) return "Just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;

  return formatDate(date);
}

function getActivityLabel(event) {
  const action = event.payload?.action;
  const repo = event.repo?.name?.split("/").pop() || "a repository";

  switch (event.type) {
    case "PushEvent": {
      const count = event.payload?.commits?.length || 0;
      return {
        type: "Commit",
        description: `Pushed ${count || "new"} commit${count === 1 ? "" : "s"} to ${repo}`,
        icon: "↗",
      };
    }
    case "PullRequestEvent":
      return {
        type: "Pull request",
        description: `${action || "Updated"} a pull request in ${repo}`,
        icon: "⑂",
      };
    case "IssuesEvent":
      return {
        type: "Issue",
        description: `${action || "Updated"} an issue in ${repo}`,
        icon: "#",
      };
    case "CreateEvent":
      return {
        type: "Created",
        description: `Created something in ${repo}`,
        icon: "+",
      };
    case "WatchEvent":
      return {
        type: "Star",
        description: `Starred ${repo}`,
        icon: "★",
      };
    case "ForkEvent":
      return {
        type: "Fork",
        description: `Forked ${repo}`,
        icon: "⑃",
      };
    case "ReleaseEvent":
      return {
        type: "Release",
        description: `Published a release in ${repo}`,
        icon: "◈",
      };
    default:
      return {
        type: "Activity",
        description: `Activity in ${repo}`,
        icon: "•",
      };
  }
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
      Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate())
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
          count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : count <= 5 ? 3 : 4,
      };
    });
  }, [events]);

  const total = days.reduce((sum, day) => sum + day.count, 0);
  const activeDays = days.filter((day) => day.count > 0).length;

  return (
    <div className="gh-activity">
      <div className="gh-activity-heading">
        <div>
          <span className="gh-section-eyebrow">ACTIVITY OVERVIEW</span>
          <h3>Public activity</h3>
        </div>
        <span className="gh-activity-total">{total} events</span>
      </div>

      <div className="gh-grid-scroll">
        <div className="gh-activity-grid">
          {days.map((day) => (
            <div
              key={day.key}
              className={`gh-day gh-level-${day.level}`}
              title={`${day.count} public events on ${day.key}`}
              aria-label={`${day.count} public events on ${day.key}`}
            />
          ))}
        </div>
      </div>

      <div className="gh-grid-footer">
        <span>{activeDays} active days in the last 12 weeks</span>
        <div className="gh-legend">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <span key={level} className={`gh-day gh-level-${level}`} />
          ))}
          <span>More</span>
        </div>
      </div>

      <p className="gh-data-note">
        Based on publicly available GitHub events, not the official contributions graph.
      </p>
    </div>
  );
}

export function Githubstats() {
  const { githubStats, copy } = portfolio;
  const { username, profileBaseUrl } = githubStats;

  const [user, setUser] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);
  const [activeTab, setActiveTab] = useState("activity");

  const profileUrl = `${profileBaseUrl}/${username}`;

  const fetchStats = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    setError("");

    try {
      const headers = {
        Accept: "application/vnd.github+json",
      };

      const [userResponse, eventsResponse] = await Promise.all([
        fetch(`${API}/users/${encodeURIComponent(username)}`, { headers }),
        fetch(
          `${API}/users/${encodeURIComponent(username)}/events/public?per_page=100`,
          { headers }
        ),
      ]);

      if (!userResponse.ok) {
        throw new Error(
          userResponse.status === 403
            ? "GitHub API rate limit reached. Try again later."
            : "Unable to load GitHub profile."
        );
      }

      if (!eventsResponse.ok) {
        throw new Error("Unable to load recent GitHub activity.");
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

  const activitySummary = useMemo(() => {
    return events.reduce((summary, event) => {
      if (event.type === "PushEvent") summary.commits++;
      if (event.type === "PullRequestEvent") summary.pullRequests++;
      if (event.type === "IssuesEvent") summary.issues++;
      return summary;
    }, { commits: 0, pullRequests: 0, issues: 0 });
  }, [events]);

  const recentEvents = events.slice(0, 6);

  return (
    <section
      className="section-band split-section github-stats-section"
      id="github-stats"
    >
      <div>
        <h2 className="section-label">{copy.githubStats.title}</h2>
        <p className="section-sub">{copy.githubStats.subtitle}</p>
      </div>

      <div className="gh-card">
        <div className="gh-card-header">
          <div className="gh-profile">
            <img
              className="gh-avatar"
              src={`https://github.com/${encodeURIComponent(username)}.png?size=96`}
              alt={`${username}'s GitHub avatar`}
              loading="lazy"
            />
            <div>
              <h3>{user?.name || username}</h3>
              <a href={profileUrl} target="_blank" rel="noopener noreferrer">
                @{username} ↗
              </a>
            </div>
          </div>

          <div className="gh-live-status">
            <span className="gh-status-dot" />
            Public profile
          </div>
        </div>

        <div className="gh-stats-row">
          <div className="gh-stat">
            <span>Repositories</span>
            <strong>{loading && !user ? "—" : formatNumber(user?.public_repos)}</strong>
          </div>
          <div className="gh-stat">
            <span>Followers</span>
            <strong>{loading && !user ? "—" : formatNumber(user?.followers)}</strong>
          </div>
          <div className="gh-stat">
            <span>Following</span>
            <strong>{loading && !user ? "—" : formatNumber(user?.following)}</strong>
          </div>
        </div>

        <div className="gh-tabs">
          <button
            className={activeTab === "activity" ? "active" : ""}
            onClick={() => setActiveTab("activity")}
          >
            Activity
          </button>
          <button
            className={activeTab === "summary" ? "active" : ""}
            onClick={() => setActiveTab("summary")}
          >
            Overview
          </button>
        </div>

        {error && (
          <div className="gh-error" role="alert">
            {error}
            <button onClick={() => fetchStats()}>Retry</button>
          </div>
        )}

        {activeTab === "activity" ? (
          <>
            {loading && !user ? (
              <div className="gh-loading">Loading GitHub activity...</div>
            ) : (
              <>
                <ActivityGrid events={events} />

                <div className="gh-recent">
                  <div className="gh-activity-heading">
                    <div>
                      <span className="gh-section-eyebrow">LATEST UPDATES</span>
                      <h3>Recent activity</h3>
                    </div>
                    <span className="gh-activity-total">Latest events</span>
                  </div>

                  {recentEvents.length ? (
                    <div className="gh-event-list">
                      {recentEvents.map((event) => {
                        const activity = getActivityLabel(event);

                        return (
                          <a
                            className="gh-event"
                            key={event.id}
                            href={`https://github.com/${event.repo?.name || username}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <span className="gh-event-icon">{activity.icon}</span>
                            <span className="gh-event-content">
                              <strong>{activity.type}</strong>
                              <span>{activity.description}</span>
                            </span>
                            <time>{timeAgo(event.created_at)}</time>
                          </a>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="gh-empty">No recent public activity found.</p>
                  )}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="gh-overview">
            <span className="gh-section-eyebrow">RECENT PUBLIC EVENTS</span>
            <div className="gh-overview-grid">
              <div>
                <strong>{activitySummary.commits}</strong>
                <span>Push events</span>
              </div>
              <div>
                <strong>{activitySummary.pullRequests}</strong>
                <span>Pull requests</span>
              </div>
              <div>
                <strong>{activitySummary.issues}</strong>
                <span>Issue events</span>
              </div>
              <div>
                <strong>{events.length}</strong>
                <span>Events fetched</span>
              </div>
            </div>
            <p className="gh-data-note">
              Counts represent the latest public events returned by GitHub,
              not lifetime totals.
            </p>
          </div>
        )}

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
          >
            <span className={loading ? "gh-spinning" : ""}>↻</span>
            Refresh
          </button>

          <a href={profileUrl} target="_blank" rel="noopener noreferrer">
            View GitHub profile ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default Githubstats;
