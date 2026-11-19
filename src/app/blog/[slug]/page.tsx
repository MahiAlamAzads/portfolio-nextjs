import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { NavigationShell } from "@/components/layout/NavigationShell";
import { Footer } from "@/components/layout/Footer";
import { getBlogPostBySlug, getProfile } from "@/lib/queries";

export const dynamic = "force-dynamic";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found | Mahi Alam Azad" };
  }
  return {
    title: `${post.title} | Mahi Alam Azad`,
    description: post.excerpt,
  };
}

function renderFormattedLine(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={idx} className="google-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function renderContentBlocks(content: string) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={`${keyPrefix}-list`} className="google-article-list">
        {listItems.map((item, i) => (
          <li key={i}>{renderFormattedLine(item)}</li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(`empty-${idx}`);
      return;
    }
    if (line.startsWith("## ")) {
      flushList(`h2-${idx}`);
      blocks.push(
        <h2 key={`h2-${idx}`} className="google-article-h2">
          {line.replace("## ", "")}
        </h2>
      );
    } else if (line.startsWith("- ") || /^\d+\.\s/.test(line)) {
      const cleaned = line.startsWith("- ") ? line.slice(2) : line.replace(/^\d+\.\s/, "");
      listItems.push(cleaned);
    } else {
      flushList(`p-${idx}`);
      blocks.push(
        <p key={`p-${idx}`} className="google-article-p">
          {renderFormattedLine(line)}
        </p>
      );
    }
  });

  flushList("end");
  return blocks;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const [post, profile] = await Promise.all([getBlogPostBySlug(slug), getProfile()]);

  if (!post) {
    notFound();
  }

  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      <NavigationShell />
      <main className="google-main pt-120 pb-80" style={{ paddingTop: "130px", paddingBottom: "88px" }}>
        <article className="container" style={{ maxWidth: "820px" }}>
          <div className="mb-4">
            <Link href="/#blog" className="google-btn-outlined" style={{ padding: "6px 14px", fontSize: "13px" }}>
              ← Back to Engineering Blog
            </Link>
          </div>

          <header className="mb-5">
            <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
              <span className="google-pill-badge">{post.category}</span>
              <span className="google-blog-card__readtime">{post.readTime}</span>
              <span className="google-blog-card__readtime">&bull; {formattedDate}</span>
            </div>

            <h1 className="google-section__title" style={{ fontSize: "clamp(28px, 4vw, 44px)" }}>
              {post.title}
            </h1>

            <p className="google-section__sub mb-4">{post.excerpt}</p>

            <ul className="google-tag-list">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <span className="google-chip is-accent">{tag}</span>
                </li>
              ))}
            </ul>
          </header>

          <div className="google-card">
            <div className="google-article-body">{renderContentBlocks(post.content)}</div>
          </div>
        </article>
      </main>
      <Footer profile={profile} />
    </>
  );
}
