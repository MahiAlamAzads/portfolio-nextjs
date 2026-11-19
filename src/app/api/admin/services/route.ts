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

  const rows = await query("SELECT * FROM services ORDER BY display_order ASC, id ASC");
  return NextResponse.json({ success: true, data: rows });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { num, title, description, href, tags, is_filled_icon, display_order } = body;

    const tagsJson = typeof tags === "string" ? tags : JSON.stringify(tags || []);

    const res = await query<{ id: number }>(
      `INSERT INTO services (num, title, description, href, tags, is_filled_icon, display_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id`,
      [
        num || "01",
        title || "Untitled Service",
        description || "",
        href || "#",
        tagsJson,
        Boolean(is_filled_icon),
        Number(display_order) || 0,
      ]
    );

    revalidatePath("/");
    revalidatePath("/api/portfolio");

    return NextResponse.json({ success: true, id: res[0].id });
  } catch (error) {
    console.error("Service create error:", error);
    return NextResponse.json({ error: "Failed to create service" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { id, num, title, description, href, tags, is_filled_icon, display_order } = body;

    if (!id) {
      return NextResponse.json({ error: "Service ID is required" }, { status: 400 });
    }

    const tagsJson = typeof tags === "string" ? tags : JSON.stringify(tags || []);

    await query(
      `UPDATE services
       SET num = $1,
           title = $2,
           description = $3,
           href = $4,
           tags = $5,
           is_filled_icon = $6,
           display_order = $7
       WHERE id = $8`,
      [
        num,
        title,
        description,
        href,
        tagsJson,
        Boolean(is_filled_icon),
        Number(display_order) || 0,
        Number(id),
      ]
    );

    revalidatePath("/");
    revalidatePath("/api/portfolio");

    return NextResponse.json({ success: true, message: "Service updated" });
  } catch (error) {
    console.error("Service update error:", error);
    return NextResponse.json({ error: "Failed to update service" }, { status: 500 });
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
      return NextResponse.json({ error: "Service ID is required" }, { status: 400 });
    }

    await query("DELETE FROM services WHERE id = $1", [Number(id)]);

    revalidatePath("/");
    revalidatePath("/api/portfolio");

    return NextResponse.json({ success: true, message: "Service deleted" });
  } catch (error) {
    console.error("Service delete error:", error);
    return NextResponse.json({ error: "Failed to delete service" }, { status: 500 });
  }
}
