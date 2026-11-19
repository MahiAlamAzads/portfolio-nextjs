import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { query } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await query(
    "SELECT * FROM blog_posts ORDER BY display_order ASC, published_at DESC, id DESC"
  );
  return NextResponse.json({ success: true, data: rows });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const {
      slug,
      title,
      excerpt,
      content,
      category,
      read_time,
      tags,
      is_published,
      display_order,
    } = body;

    const finalTitle = title || "Untitled Engineering Post";
    const finalSlug = slug ? slugify(slug) : `${slugify(finalTitle)}-${Date.now()}`;
    const tagsJson = typeof tags === "string" ? tags : JSON.stringify(tags || []);

    const res = await query<{ id: number }>(
      `INSERT INTO blog_posts (slug, title, excerpt, content, category, read_time, tags, is_published, display_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id`,
      [
        finalSlug,
        finalTitle,
        excerpt || "",
        content || "",
        category || "Engineering",
        read_time || "5 min read",
        tagsJson,
        is_published !== undefined ? Boolean(is_published) : true,
        Number(display_order) || 0,
      ]
    );

    revalidatePath("/");
    revalidatePath(`/blog/${finalSlug}`);

    return NextResponse.json({ success: true, id: res[0].id });
  } catch (error) {
    console.error("Blog create error:", error);
    return NextResponse.json({ error: "Failed to create blog post" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const {
      id,
      slug,
      title,
      excerpt,
      content,
      category,
      read_time,
      tags,
      is_published,
      display_order,
    } = body;

    if (!id) {
      return NextResponse.json({ error: "Blog post ID is required" }, { status: 400 });
    }

    const finalSlug = slug ? slugify(slug) : slugify(title || `post-${id}`);
    const tagsJson = typeof tags === "string" ? tags : JSON.stringify(tags || []);

    await query(
      `UPDATE blog_posts
       SET slug = $1,
           title = $2,
           excerpt = $3,
           content = $4,
           category = $5,
           read_time = $6,
           tags = $7,
           is_published = $8,
           display_order = $9
       WHERE id = $10`,
      [
        finalSlug,
        title,
        excerpt,
        content,
        category || "Engineering",
        read_time || "5 min read",
        tagsJson,
        Boolean(is_published),
        Number(display_order) || 0,
        Number(id),
      ]
    );

    revalidatePath("/");
    revalidatePath(`/blog/${finalSlug}`);

    return NextResponse.json({ success: true, message: "Blog post updated" });
  } catch (error) {
    console.error("Blog update error:", error);
    return NextResponse.json({ error: "Failed to update blog post" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Blog post ID is required" }, { status: 400 });
    }

    await query("DELETE FROM blog_posts WHERE id = $1", [Number(id)]);
    revalidatePath("/");

    return NextResponse.json({ success: true, message: "Blog post deleted" });
  } catch (error) {
    console.error("Blog delete error:", error);
    return NextResponse.json({ error: "Failed to delete blog post" }, { status: 500 });
  }
}
