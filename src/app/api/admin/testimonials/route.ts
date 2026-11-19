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

  const rows = await query("SELECT * FROM testimonials ORDER BY display_order ASC, id ASC");
  return NextResponse.json({ success: true, data: rows });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { quote, author, role, avatar, is_dark, display_order } = body;

    const res = await query<{ id: number }>(
      `INSERT INTO testimonials (quote, author, role, avatar, is_dark, display_order)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id`,
      [
        quote || "",
        author || "Client",
        role || "Partner",
        avatar || "/assets/imgs/pages/home-12/sec-7-avatar-1.webp",
        Boolean(is_dark),
        Number(display_order) || 0,
      ]
    );

    revalidatePath("/");
    revalidatePath("/api/portfolio");

    return NextResponse.json({ success: true, id: res[0].id });
  } catch (error) {
    console.error("Testimonial create error:", error);
    return NextResponse.json({ error: "Failed to create testimonial" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { id, quote, author, role, avatar, is_dark, display_order } = body;

    if (!id) {
      return NextResponse.json({ error: "Testimonial ID is required" }, { status: 400 });
    }

    await query(
      `UPDATE testimonials
       SET quote = $1,
           author = $2,
           role = $3,
           avatar = $4,
           is_dark = $5,
           display_order = $6
       WHERE id = $7`,
      [
        quote,
        author,
        role,
        avatar,
        Boolean(is_dark),
        Number(display_order) || 0,
        Number(id),
      ]
    );

    revalidatePath("/");
    revalidatePath("/api/portfolio");

    return NextResponse.json({ success: true, message: "Testimonial updated" });
  } catch (error) {
    console.error("Testimonial update error:", error);
    return NextResponse.json({ error: "Failed to update testimonial" }, { status: 500 });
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
      return NextResponse.json({ error: "Testimonial ID is required" }, { status: 400 });
    }

    await query("DELETE FROM testimonials WHERE id = $1", [Number(id)]);

    revalidatePath("/");
    revalidatePath("/api/portfolio");

    return NextResponse.json({ success: true, message: "Testimonial deleted" });
  } catch (error) {
    console.error("Testimonial delete error:", error);
    return NextResponse.json({ error: "Failed to delete testimonial" }, { status: 500 });
  }
}
