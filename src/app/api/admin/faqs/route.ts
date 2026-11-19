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

  const rows = await query("SELECT * FROM faqs ORDER BY display_order ASC, id ASC");
  return NextResponse.json({ success: true, data: rows });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { question, answer, display_order } = body;

    const res = await query<{ id: number }>(
      `INSERT INTO faqs (question, answer, display_order)
       VALUES ($1, $2, $3)
       RETURNING id`,
      [
        question || "New Question?",
        answer || "",
        Number(display_order) || 0,
      ]
    );

    revalidatePath("/");
    revalidatePath("/api/portfolio");

    return NextResponse.json({ success: true, id: res[0].id });
  } catch (error) {
    console.error("FAQ create error:", error);
    return NextResponse.json({ error: "Failed to create FAQ" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { id, question, answer, display_order } = body;

    if (!id) {
      return NextResponse.json({ error: "FAQ ID is required" }, { status: 400 });
    }

    await query(
      `UPDATE faqs
       SET question = $1,
           answer = $2,
           display_order = $3
       WHERE id = $4`,
      [
        question,
        answer,
        Number(display_order) || 0,
        Number(id),
      ]
    );

    revalidatePath("/");
    revalidatePath("/api/portfolio");

    return NextResponse.json({ success: true, message: "FAQ updated" });
  } catch (error) {
    console.error("FAQ update error:", error);
    return NextResponse.json({ error: "Failed to update FAQ" }, { status: 500 });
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
      return NextResponse.json({ error: "FAQ ID is required" }, { status: 400 });
    }

    await query("DELETE FROM faqs WHERE id = $1", [Number(id)]);

    revalidatePath("/");
    revalidatePath("/api/portfolio");

    return NextResponse.json({ success: true, message: "FAQ deleted" });
  } catch (error) {
    console.error("FAQ delete error:", error);
    return NextResponse.json({ error: "Failed to delete FAQ" }, { status: 500 });
  }
}
