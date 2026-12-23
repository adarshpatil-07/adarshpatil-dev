import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/portfolio/About/About";
import { Blogs } from "@/components/portfolio/Blogs/Blogs";
import { Contact } from "@/components/portfolio/Contact/Contact";
import { Footer } from "@/components/portfolio/Footer/Footer";
import { Header } from "@/components/portfolio/Header/Header";
import { Hero } from "@/components/portfolio/Hero/Hero";
import { OpenSource } from "@/components/portfolio/OpenSource/OpenSource";
import { Projects } from "@/components/portfolio/Projects/Projects";
import { Skills } from "@/components/portfolio/Skills/Skills";
import { Githubstats } from "@/components/portfolio/githubstats/Githubstats";
import { Timeline } from "@/components/portfolio/Timeline/Timeline";
import { portfolio } from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => {
    const title = `${portfolio.name} | ${portfolio.role}`;
    const description = `${portfolio.name} is a ${portfolio.role.toLowerCase()} focused on full-stack development, AI/ML systems, and building practical real-world software.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: portfolio.siteUrl },
        { property: "og:type", content: "website" },
        { property: "og:image", content: `${portfolio.siteUrl}/og-image.png` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: `${portfolio.siteUrl}/og-image.png` },
      ],
      links: [{ rel: "canonical", href: portfolio.siteUrl }],
    };
  },
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main id="home">
        <Hero />
        <div className="wrap">
          <About />
          <Projects />
          <Skills />
          <Githubstats />
          <Timeline />
          <OpenSource />
          <Blogs />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}