
import { useState } from "react";
import { portfolio } from "@/data/portfolio";
import {
  ArrowDownIcon,
  ArrowRightIcon,
} from "@/components/portfolio/SocialIcons/SocialIcons";
import "./Blogs.css";

export function Blogs() {
  const { blogs, copy } = portfolio;
  const [expandedBlogs, setExpandedBlogs] = useState<number[]>([0]);

  if (blogs.length === 0) return null;

  const toggleBlog = (index: number) => {
    setExpandedBlogs((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  };

  return (
    <section className="section-band split-section blog-section" id="blogs">
      <div>
        <h2 className="section-label">{copy.blogs.title}</h2>
        <p className="section-sub">{copy.blogs.subtitle}</p>
      </div>

      <div className="blogs-list">
        {blogs.map((blog, index) => {
          const isExpanded = expandedBlogs.includes(index);

          return (
            <article className="blog-card" key={blog.href}>
              <div className="blog-card-meta">
                <span className="blog-platform">{blog.platform}</span>
                <time>{blog.date}</time>
              </div>

              <div className="blog-card-heading">
                <h3 className="blog-card-title">
                  <a
                    href={blog.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {blog.title}
                  </a>
                </h3>

                <button
                  type="button"
                  className="blog-toggle"
                  onClick={() => toggleBlog(index)}
                  aria-expanded={isExpanded}
                  aria-label={`${isExpanded ? "Hide" : "Show"} details for ${blog.title}`}
                >
                  <span
                    className={`blog-toggle-arrow ${isExpanded ? "is-expanded" : ""}`}
                  >
                    <ArrowDownIcon />
                  </span>
                </button>
              </div>

              {isExpanded && (
                <>
                  <p className="blog-card-desc">{blog.description}</p>

                  <ul className="blog-tags" aria-label={copy.blogs.tagsLabel}>
                    {blog.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </>
              )}

              <div className="blog-card-footer">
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
          );
        })}
      </div>
    </section>
  );
}

export default Blogs;
