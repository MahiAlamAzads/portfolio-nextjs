import React from "react";
import Link from "next/link";
import { BlogPostItem } from "@/types";

interface BlogSectionProps {
  posts?: BlogPostItem[];
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "2026";
  }
}

export function BlogSection({ posts = [] }: BlogSectionProps) {
  if (!posts || posts.length === 0) return null;

  return (
    <section id="blog" className="google-section" aria-label="Engineering Blog">
      <div className="container">
        <header className="google-section__header">
          <span className="google-eyebrow">ENGINEERING BLOG &amp; NOTES</span>
          <h2 className="google-section__title">Technical Writing &amp; Architecture Notes.</h2>
          <p className="google-section__sub">
            Deep dives into distributed task queues, offline-first synchronization, and transactional PostgreSQL systems.
          </p>
        </header>

        <div className="google-blog-grid">
          {posts.map((post) => (
            <article key={post.id} className="google-blog-card">
              <div className="google-blog-card__meta">
                <span className="google-pill-badge">{post.category}</span>
                <span className="google-blog-card__readtime">{post.readTime}</span>
              </div>

              <h3 className="google-blog-card__title">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>

              <p className="google-blog-card__excerpt">{post.excerpt}</p>

              <ul className="google-tag-list mb-4" aria-label="Article tags">
                {post.tags.map((tag) => (
                  <li key={tag}>
                    <span className="google-chip">{tag}</span>
                  </li>
                ))}
              </ul>

              <div className="google-blog-card__footer mt-auto">
                <span className="google-blog-card__date">{formatDate(post.publishedAt)}</span>
                <Link href={`/blog/${post.slug}`} className="google-blog-card__link">
                  <span>Read Article</span>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
