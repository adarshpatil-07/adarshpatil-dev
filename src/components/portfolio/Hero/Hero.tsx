import { useState } from "react";
import { portfolio } from "@/data/portfolio";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  SocialIcon,
} from "@/components/portfolio/SocialIcons/SocialIcons";
import "./Hero.css";

import profile1 from "@/assets/profile1.jpeg";
import profile2 from "@/assets/profile2.gif";
import punisher from "@/assets/punisher.png";

export function Hero() {
  const [showSecondProfile, setShowSecondProfile] = useState(true);

  return (
    <section className="hero-section" aria-label={portfolio.copy.hero.sectionLabel}>
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap">
        <div className="hero">
          <div className="hero-copy">
            <p className="hero-greeting">{portfolio.copy.hero.greeting}</p>
            <h1 className="hero-title">{portfolio.name}</h1>
            <p className="hero-subtitle">{portfolio.copy.hero.subtitle}</p>
            <p className="hero-lead">{portfolio.copy.hero.lead}</p>

            <div className="hero-cta">
              <a className="pill pill-solid" href="#projects">
                <span>{portfolio.copy.hero.primaryCtaLabel}</span>
                <ArrowRightIcon />
              </a>
              <a className="pill" href="#about">
                <span>{portfolio.copy.hero.secondaryCtaLabel}</span>
                <ArrowDownIcon />
              </a>
            </div>

            <div className="socials-row">
              {portfolio.socials.map((social) => (
                <a
                  key={social.type}
                  href={social.href}
                  aria-label={social.label}
                  title={social.label}
                  target={social.type === "email" ? undefined : "_blank"}
                  rel={social.type === "email" ? undefined : "noopener noreferrer"}
                >
                  <SocialIcon type={social.type} />
                </a>
              ))}
              <a
                href={portfolio.resumeHref}
                aria-label={portfolio.copy.hero.resumeLabel}
                title={portfolio.copy.hero.resumeLabel}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SocialIcon type="resume" />
              </a>
            </div>
          </div>

          <div className="hero-photo">
            <div className="hero-ring" aria-hidden="true" />

            <div className="hero-portrait-mask">
              <img
                className="hero-portrait-img"
                src={showSecondProfile ? profile2 : profile1}
                alt={portfolio.copy.hero.profileImageAlt}
                width={400}
                height={500}
                fetchPriority="high"
              />
            </div>

            <button
              type="button"
              className="hero-photo-toggle"
              onClick={() => setShowSecondProfile((prev) => !prev)}
              aria-label="Switch profile picture"
              aria-pressed={showSecondProfile}
              title="Switch profile picture"
            >
              <img src={punisher} alt="" aria-hidden="true" />
            </button>
          </div>

          <a className="hero-scroll" href="#about">
            <span className="hero-mouse" aria-hidden="true" />
            <span>{portfolio.copy.hero.scrollLabel}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
