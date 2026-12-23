import { createFileRoute, Link } from "@tanstack/react-router";
import { ContactForm } from "@/components/portfolio/Contact/Contact";
import { Footer } from "@/components/portfolio/Footer/Footer";
import { Header } from "@/components/portfolio/Header/Header";
import { ArrowLeftIcon } from "@/components/portfolio/SocialIcons/SocialIcons";
import { portfolio } from "@/data/portfolio";

export const Route = createFileRoute("/contact")({
  head: () => {
    const title = `Contact | ${portfolio.name}`;
    const description = `Send a message to ${portfolio.name} about internships, projects, or other opportunities.`;
    const url = `${portfolio.siteUrl}/contact`;

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <Header />
      <main id="top" className="subpage-main">
        <div className="wrap">
          <Link to="/" className="back-link">
            <ArrowLeftIcon />
            <span>{portfolio.copy.projects.backHomeLabel}</span>
          </Link>

          <h1 className="subpage-title">{portfolio.copy.contact.form.title}</h1>
          <p className="subpage-desc">{portfolio.copy.contact.form.introduction}</p>

          <ContactForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
