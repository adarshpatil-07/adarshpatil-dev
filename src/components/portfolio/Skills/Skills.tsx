
import { useState } from "react";
import { portfolio } from "@/data/portfolio";
import { SkillIcon } from "@/components/portfolio/SocialIcons/SocialIcons";
import "./Skills.css";

export function Skills() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section className="section-band skills-section" id="skills">
      <div className="skills-heading">
        <div className="skills-eyebrow">
          {portfolio.copy.skills.title}
        </div>

        <p className="skills-subtitle">
          {portfolio.copy.skills.subtitle}
        </p>
      </div>

      <div className="skills-content">
        <div className="skills-grid">
          {portfolio.featuredSkills.map((skill) => (
            <div className="skill-tile" key={skill.name}>
              <SkillIcon icon={skill.icon} />
              <span>{skill.name}</span>
            </div>
          ))}
        </div>

        <div className="skills-toggle-wrap">
          <button
            type="button"
            className="skills-toggle-btn"
            aria-expanded={showAll}
            onClick={() => setShowAll((value) => !value)}
          >
            {showAll
              ? portfolio.copy.skills.hideAllLabel
              : portfolio.copy.skills.showAllLabel}
          </button>
        </div>

        {showAll ? (
          <div className="skills-all-groups">
            {portfolio.skills.map((group) => (
              <div className="skills-group-row" key={group.title}>
                <h3 className="skills-group-title">{group.title}</h3>
                <p className="skills-group-items">
                  {group.skills.join(", ")}
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default Skills;
