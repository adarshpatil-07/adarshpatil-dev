import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { type ReactNode } from "react";
import { portfolio } from "@/data/portfolio";

import appCss from "../styles.css?url";

const siteTitle = `${portfolio.name} | ${portfolio.role}`;
const siteDescription = `${portfolio.name} is a ${portfolio.role.toLowerCase()} focused on full-stack development, AI/ML systems, and building practical real-world software.`;
const ogImage = `${portfolio.siteUrl}/og-image.png`;
const sameAs = portfolio.socials
  .filter((social) => social.type === "github" || social.type === "linkedin")
  .map((social) => social.href);

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolio.name,
  jobTitle: portfolio.role,
  url: portfolio.siteUrl,
  sameAs,
};

const themeInitScript =
  'try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;}else{document.documentElement.dataset.theme="dark";}}catch(e){document.documentElement.dataset.theme="dark";}';

function NotFoundComponent() {
  return (
    <main className="subpage-main">
      <div className="wrap">
        <h1 className="subpage-title">404</h1>
        <p className="subpage-desc">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="pill pill-solid">
          {portfolio.copy.projects.backHomeLabel}
        </Link>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <main className="subpage-main">
      <div className="wrap">
        <h1 className="subpage-title">This page did not load</h1>
        <p className="subpage-desc">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="hero-cta">
          <button
            type="button"
            className="pill pill-solid"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            Try again
          </button>
          <a href="/" className="pill">
            {portfolio.copy.projects.backHomeLabel}
          </a>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ matches }) => {
    const pathname = matches[matches.length - 1]?.pathname;
    const canonicalUrl = `${portfolio.siteUrl}${!pathname || pathname === "/" ? "" : pathname}`;
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "msvalidate.01", content: "0F5AE0231A8D6D3E4CD017753CB91FBB" },
        { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
        { name: "theme-color", content: "#070708" },
        { title: siteTitle },
        { name: "description", content: siteDescription },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: portfolio.name },
        { property: "og:title", content: siteTitle },
        { property: "og:description", content: siteDescription },
        { property: "og:url", content: portfolio.siteUrl },
        { property: "og:image", content: ogImage },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: `${portfolio.name}, ${portfolio.role}` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: siteTitle },
        { name: "twitter:description", content: siteDescription },
        { name: "twitter:image", content: ogImage },
        { "script:ld+json": personJsonLd } as Record<string, unknown>,
      ],
      links: [
        { rel: "canonical", href: canonicalUrl },
        { rel: "stylesheet", href: appCss },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        { rel: "icon", href: "/favicon.ico", sizes: "any" },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
