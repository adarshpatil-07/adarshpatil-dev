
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
    <section className="section-band blog-section" id="blogs">
      <div className="blog-heading">
        <div className="blog-eyebrow">{copy.blogs.title}</div>
        <p className="blog-subtitle">{copy.blogs.subtitle}</p>
      </div>

      <div className="blogs-list" aria-label={copy.blogs.title}>
        {blogs.map((blog, index) => {
          const isExpanded = expandedBlogs.includes(index);
          const detailsId = `blog-details-${index}`;

          return (
            <article className="blog-entry" key={blog.href}>
              <div className="blog-entry-meta">
                <span className="blog-platform">{blog.platform}</span>
                <time>{blog.date}</time>
              </div>

              <div className="blog-entry-heading">
                <h3 className="blog-entry-title">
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
                  aria-controls={detailsId}
                  aria-label={`${isExpanded ? "Hide" : "Show"} details for ${blog.title}`}
                >
                  <span
                    className={`blog-toggle-arrow ${isExpanded ? "is-expanded" : ""}`}
                  >
                    <ArrowDownIcon />
                  </span>
                </button>
              </div>

              <div id={detailsId} hidden={!isExpanded}>
                <p className="blog-entry-description">
                  {blog.description}
                </p>

                <ul className="blog-tags" aria-label={copy.blogs.tagsLabel}>
                  {blog.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>

              <div className="blog-entry-footer">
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
