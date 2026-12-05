import { portfolio } from "@/data/portfolio";
import { ArrowRightIcon } from "@/components/portfolio/SocialIcons";

export function Blogs() {
  const { blogs, copy } = portfolio;

  if (blogs.length === 0) return null;

  return (
    <section className="section-band split-section blog-section" id="blogs">
      <div>
        <h2 className="section-label">{copy.blogs.title}</h2>
        <p className="section-sub">{copy.blogs.subtitle}</p>
      </div>

      <div className="blogs-list">
        {blogs.map((blog) => (
          <article className="blog-card" key={blog.href}>
            <div className="blog-card-meta">
              <span className="blog-platform">{blog.platform}</span>
              <time>{blog.date}</time>
            </div>

            <h3 className="blog-card-title">
              <a href={blog.href} target="_blank" rel="noopener noreferrer">
                {blog.title}
              </a>
            </h3>
            <p className="blog-card-desc">{blog.description}</p>

            <div className="blog-card-footer">
              <ul className="blog-tags" aria-label={copy.blogs.tagsLabel}>
                {blog.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <a
                className="blog-read-link"
                href={blog.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.blogs.readLabel}: ${blog.title}`}
              >
                <span>{copy.blogs.readLabel}</span>
                <ArrowRightIcon />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Blogs;