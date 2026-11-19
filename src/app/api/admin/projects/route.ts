import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { query } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await query("SELECT * FROM projects ORDER BY display_order ASC, id ASC");
  return NextResponse.json({ success: true, data: rows });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { num, title, description, image, href, tags, display_order } = body;

    const tagsJson = typeof tags === "string" ? tags : JSON.stringify(tags || []);

    const res = await query<{ id: number }>(
      `INSERT INTO projects (num, title, description, image, href, tags, display_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id`,
      [
        num || "01",
        title || "Untitled Project",
        description || "",
        image || "/assets/imgs/pages/home-12/sec-2-project-1.webp",
        href || "#",
        tagsJson,
        Number(display_order) || 0,
      ]
    );

    revalidatePath("/");
    revalidatePath("/api/portfolio");

    return NextResponse.json({ success: true, id: res[0].id });
  } catch (error) {
    console.error("Project create error:", error);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { id, num, title, description, image, href, tags, display_order } = body;

    if (!id) {
      return NextResponse.json({ error: "Project ID is required" }, { status: 400 });
    }

    const tagsJson = typeof tags === "string" ? tags : JSON.stringify(tags || []);

    await query(
      `UPDATE projects
       SET num = $1,
           title = $2,
           description = $3,
           image = $4,
           href = $5,
           tags = $6,
           display_order = $7
       WHERE id = $8`,
      [
        num,
        title,
        description,
        image,
        href,
        tagsJson,
        Number(display_order) || 0,
        Number(id),
      ]
    );

    revalidatePath("/");
    revalidatePath("/api/portfolio");

    return NextResponse.json({ success: true, message: "Project updated" });
  } catch (error) {
    console.error("Project update error:", error);
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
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
      return NextResponse.json({ error: "Project ID is required" }, { status: 400 });
    }

    await query("DELETE FROM projects WHERE id = $1", [Number(id)]);

    revalidatePath("/");
    revalidatePath("/api/portfolio");

    return NextResponse.json({ success: true, message: "Project deleted" });
  } catch (error) {
    console.error("Project delete error:", error);
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}
