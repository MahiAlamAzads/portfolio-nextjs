import { query } from "./db";
import { ProjectItem, ServiceItem, ProcessItem, TestimonialItem, FaqItem, BlogPostItem } from "@/types";

export interface ProfileRecord {
  id: number;
  full_name: string;
  headline_line1: string;
  headline_line2: string;
  status_text: string;
  subheadline: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  github_url: string;
  linkedin_url: string;
  website_url: string;
  years_experience: string;
  projects_count: string;
  clients_count: string;
  avatar_url: string;
  updated_at?: string;
}

export interface ContactMessageRecord {
  id: number;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export async function getProfile(): Promise<ProfileRecord | null> {
  try {
    const rows = await query<ProfileRecord>("SELECT * FROM profile WHERE id = 1 LIMIT 1");
    return rows[0] || null;
  } catch (error) {
    console.error("Failed to fetch profile from DB:", error);
    return null;
  }
}

export async function getProjects(): Promise<ProjectItem[]> {
  try {
    interface DbProject {
      id: number;
      num: string;
      title: string;
      description: string;
      image: string;
      href: string;
      github_url?: string;
      metric_badge?: string;
      tags: { label: string; isFilled?: boolean }[] | string;
      display_order: number;
    }
    const rows = await query<DbProject>("SELECT * FROM projects ORDER BY display_order ASC, id ASC");
    return rows.map((r) => ({
      id: String(r.id),
      num: r.num,
      title: r.title,
      description: r.description,
      image: r.image,
      href: r.href,
      githubUrl: r.github_url || "https://github.com/MahiAlamAzads",
      metricBadge: r.metric_badge || "⚡ HIGH THROUGHPUT",
      tags: typeof r.tags === "string" ? JSON.parse(r.tags) : r.tags || [],
    }));
  } catch (error) {
    console.error("Failed to fetch projects from DB:", error);
    return [];
  }
}

export async function getServices(): Promise<ServiceItem[]> {
  try {
    interface DbService {
      id: number;
      num: string;
      title: string;
      description: string;
      href: string;
      tags: string[] | string;
      is_filled_icon: boolean;
      display_order: number;
    }
    const rows = await query<DbService>("SELECT * FROM services ORDER BY display_order ASC, id ASC");
    return rows.map((r) => ({
      id: String(r.id),
      num: r.num,
      title: r.title,
      description: r.description,
      href: r.href,
      tags: typeof r.tags === "string" ? JSON.parse(r.tags) : r.tags || [],
      isFilledIcon: r.is_filled_icon,
    }));
  } catch (error) {
    console.error("Failed to fetch services from DB:", error);
    return [];
  }
}

export async function getProcessSteps(): Promise<ProcessItem[]> {
  try {
    interface DbProcess {
      id: number;
      step_number: string;
      title: string;
      description: string;
      image: string;
      display_order: number;
    }
    const rows = await query<DbProcess>("SELECT * FROM process_steps ORDER BY display_order ASC, id ASC");
    return rows.map((r) => ({
      id: String(r.id),
      stepNumber: r.step_number,
      title: r.title,
      description: r.description,
      image: r.image,
    }));
  } catch (error) {
    console.error("Failed to fetch process steps from DB:", error);
    return [];
  }
}

export async function getTestimonials(): Promise<TestimonialItem[]> {
  try {
    interface DbTestimonial {
      id: number;
      quote: string;
      author: string;
      role: string;
      avatar: string;
      is_dark: boolean;
      display_order: number;
    }
    const rows = await query<DbTestimonial>("SELECT * FROM testimonials ORDER BY display_order ASC, id ASC");
    return rows.map((r) => ({
      id: String(r.id),
      quote: r.quote,
      author: r.author,
      role: r.role,
      avatar: r.avatar,
      isDark: r.is_dark,
    }));
  } catch (error) {
    console.error("Failed to fetch testimonials from DB:", error);
    return [];
  }
}

export async function getFaqs(): Promise<FaqItem[]> {
  try {
    interface DbFaq {
      id: number;
      question: string;
      answer: string;
      display_order: number;
    }
    const rows = await query<DbFaq>("SELECT * FROM faqs ORDER BY display_order ASC, id ASC");
    return rows.map((r) => ({
      id: String(r.id),
      question: r.question,
      answer: r.answer,
    }));
  } catch (error) {
    console.error("Failed to fetch FAQs from DB:", error);
    return [];
  }
}

export async function getContactMessages(): Promise<ContactMessageRecord[]> {
  try {
    return await query<ContactMessageRecord>(
      "SELECT * FROM contact_messages ORDER BY created_at DESC"
    );
  } catch (error) {
    console.error("Failed to fetch contact messages from DB:", error);
    return [];
  }
}

interface DbBlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  read_time: string;
  tags: string[] | string;
  is_published: boolean;
  published_at: string;
}

function mapBlogPost(r: DbBlogPost): BlogPostItem {
  return {
    id: String(r.id),
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt,
    content: r.content,
    category: r.category || "Engineering",
    readTime: r.read_time || "5 min read",
    tags: typeof r.tags === "string" ? JSON.parse(r.tags) : r.tags || [],
    isPublished: Boolean(r.is_published),
    publishedAt: r.published_at ? new Date(r.published_at).toISOString() : new Date().toISOString(),
  };
}

export async function getBlogPosts(publishedOnly = true): Promise<BlogPostItem[]> {
  try {
    const sql = publishedOnly
      ? "SELECT * FROM blog_posts WHERE is_published = TRUE ORDER BY display_order ASC, published_at DESC, id DESC"
      : "SELECT * FROM blog_posts ORDER BY display_order ASC, published_at DESC, id DESC";
    const rows = await query<DbBlogPost>(sql);
    return rows.map(mapBlogPost);
  } catch (error) {
    console.error("Failed to fetch blog posts from DB:", error);
    return [];
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPostItem | null> {
  try {
    const rows = await query<DbBlogPost>(
      "SELECT * FROM blog_posts WHERE slug = $1 AND is_published = TRUE LIMIT 1",
      [slug]
    );
    return rows[0] ? mapBlogPost(rows[0]) : null;
  } catch (error) {
    console.error("Failed to fetch blog post by slug:", error);
    return null;
  }
}
