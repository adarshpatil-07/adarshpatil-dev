import type { AboutFact, SkillIconKey, SocialLink } from "@/data/portfolio";
import "./SocialIcons.css";

export function SocialIcon({ type }: { type: SocialLink["type"] | "resume" }) {
  switch (type) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M4.5 3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM2.3 9.5h4.4V22H2.3V9.5zm7.1 0h4.2v1.7h.1c.6-1.1 2-2 4.1-2 4.4 0 5.2 2.9 5.2 6.6V22h-4.4v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V22H9.4V9.5z" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
        </svg>
      );
    case "email":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      );
    case "resume":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z" />
          <path d="M14 3v5h5M9 13h6M9 17h6" />
        </svg>
      );
  }
}

export function AboutFactIcon({ icon }: { icon: AboutFact["icon"] }) {
  switch (icon) {
    case "cap":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="m2 9 10-5 10 5-10 5L2 9zM6 11.5V16c0 1 3 2.5 6 2.5s6-1.5 6-2.5v-4.5M22 9v6" />
        </svg>
      );
    case "pin":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </svg>
      );
    case "code":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" />
        </svg>
      );
    case "heart":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20z" />
        </svg>
      );
  }
}

export function SkillIcon({ icon }: { icon: SkillIconKey }) {
  switch (icon) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--brand-react)" strokeWidth="1.4" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="var(--brand-react)" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="var(--brand-ts)" />
          <path
            d="M7.5 11.2h5.2v1.6h-1.8V19H9.1v-6.2H7.5v-1.6zm6.7 6.3c.6.4 1.3.6 2 .6.9 0 1.4-.3 1.4-.9 0-.5-.4-.8-1.4-1.2-1.4-.5-2.2-1.1-2.2-2.4 0-1.4 1.1-2.4 2.9-2.4.9 0 1.6.2 2.2.5l-.5 1.4c-.5-.3-1.1-.4-1.7-.4-.8 0-1.2.3-1.2.8 0 .5.4.7 1.5 1.1 1.4.5 2.1 1.2 2.1 2.4 0 1.5-1.1 2.5-3.1 2.5-1 0-1.9-.2-2.5-.6l.5-1.4z"
            fill="var(--brand-ts-ink)"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--brand-next)" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8.5 16V8l7.8 10M15.5 8v4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="var(--brand-tailwind)" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12z" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M11.9 3c-4.2 0-3.9 1.8-3.9 1.8v1.9h4v.6H6.4S3.5 7 3.5 11.4s2.5 4.3 2.5 4.3h1.5v-2.1s-.1-2.5 2.5-2.5h4.2s2.4 0 2.4-2.3V5.4S17 3 11.9 3zm-2.3 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
            fill="var(--brand-python-blue)"
          />
          <path
            d="M12.1 21c4.2 0 3.9-1.8 3.9-1.8v-1.9h-4v-.6h5.6s2.9.3 2.9-4.1-2.5-4.3-2.5-4.3h-1.5v2.1s.1 2.5-2.5 2.5H9.8s-2.4 0-2.4 2.3v3.4S7 21 12.1 21zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
            fill="var(--brand-python-yellow)"
          />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="var(--brand-fastapi)" />
          <path d="M13.2 5.5 7.5 13h4.2l-.9 5.5L16.5 11h-4.2l.9-5.5z" fill="var(--color-btn-ink)" />
        </svg>
      );
    case "django":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="var(--brand-django)" />
          <path
            d="M10.4 6.5h2v8.4c-1 .2-1.8.3-2.6.3-2.5 0-3.8-1.1-3.8-3.3 0-2.1 1.4-3.4 3.6-3.4.3 0 .5 0 .8.1V6.5zm0 3.8c-.2-.1-.4-.1-.7-.1-1 0-1.6.6-1.6 1.7 0 1 .6 1.6 1.6 1.6.2 0 .4 0 .7-.1v-3.1zm4-3.8h2v2h-2v-2zm0 3.1h2v5.3c0 1.8-.4 2.7-1.9 3.4l-1.5-.7c1-.5 1.4-1.2 1.4-2.5V9.6z"
            fill="var(--color-ink)"
          />
        </svg>
      );
    case "postgresql":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--brand-postgres)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <ellipse cx="12" cy="6.5" rx="7" ry="3" />
          <path d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11" />
          <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 2.5c2.8 3.6 5.2 6.8 5.2 10.6 0 3.2-2 5.6-4.5 6.6l-.7 2-.7-2c-2.5-1-4.5-3.4-4.5-6.6C6.8 9.3 9.2 6.1 12 2.5z"
            fill="var(--brand-mongo)"
          />
          <path d="M12 5v14.5" stroke="var(--color-paper)" strokeWidth="1.2" />
        </svg>
      );
    case "langchain":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--brand-langchain)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      );
  }
}

export function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowDownIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  );
}

export function ArrowLeftIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function ExternalIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}
