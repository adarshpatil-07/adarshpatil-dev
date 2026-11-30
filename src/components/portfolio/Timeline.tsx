import { portfolio } from "@/data/portfolio";

export function Timeline() {
  return (
    <section id="experience" className="site-section" style={{ paddingTop: 0 }}>
      <div className="section-inner">
        <h2 className="section-title">{portfolio.copy.timeline.title}</h2>
        <p className="section-subtitle">{portfolio.copy.timeline.subtitle}</p>
        <div className="timeline">
          {portfolio.timeline.map((item) => (
            <article key={item.title}>
              <small>{item.period ? `${item.type}, ${item.period}` : item.type}</small>
              <h3>{item.title}</h3>
              <p>
                {item.organization}, {item.location}
              </p>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
