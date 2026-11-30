import { portfolio } from "@/data/portfolio";

export function Blogs() {
  return (
    <section id="blogs" className="site-section" style={{ paddingTop: 0 }}>
      <div className="section-inner">
        <h2 className="section-title">{portfolio.copy.blogs.title}</h2>

        {portfolio.blogs.length > 0 && (
          <div className="open-source-list">
            {portfolio.blogs.map((blog) => (
              <article className="open-source-card" key={blog.title}>
                <div className="open-source-card-header">
                  <div className="open-source-card-heading">
                    <b>{blog.platform}</b>
                    <time>{blog.date}</time>
                    <h3>{blog.title}</h3>
                  </div>
                </div>

                <div className="open-source-details">
                  <p>{blog.description}</p>
                  {blog.tags.length > 0 && (
                    <div className="open-source-technologies">
                      {blog.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  )}
                </div>

                <a
                  className="site-button open-source-link"
                  href={blog.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read on {blog.platform}
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
