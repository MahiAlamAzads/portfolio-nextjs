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

  const rows = await query("SELECT * FROM process_steps ORDER BY display_order ASC, id ASC");
  return NextResponse.json({ success: true, data: rows });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { step_number, title, description, image, display_order } = body;

    const res = await query<{ id: number }>(
      `INSERT INTO process_steps (step_number, title, description, image, display_order)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [
        step_number || "01",
        title || "New Step",
        description || "",
        image || "/assets/imgs/pages/home-12/sec-4-process-1.webp",
        Number(display_order) || 0,
      ]
    );

    revalidatePath("/");
    revalidatePath("/api/portfolio");

    return NextResponse.json({ success: true, id: res[0].id });
  } catch (error) {
    console.error("Process step create error:", error);
    return NextResponse.json({ error: "Failed to create process step" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { id, step_number, title, description, image, display_order } = body;

    if (!id) {
      return NextResponse.json({ error: "Step ID is required" }, { status: 400 });
    }

    await query(
      `UPDATE process_steps
       SET step_number = $1,
           title = $2,
           description = $3,
           image = $4,
           display_order = $5
       WHERE id = $6`,
      [
        step_number,
        title,
        description,
        image,
        Number(display_order) || 0,
        Number(id),
      ]
    );

    revalidatePath("/");
    revalidatePath("/api/portfolio");

    return NextResponse.json({ success: true, message: "Process step updated" });
  } catch (error) {
    console.error("Process step update error:", error);
    return NextResponse.json({ error: "Failed to update process step" }, { status: 500 });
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
      return NextResponse.json({ error: "Step ID is required" }, { status: 400 });
    }

    await query("DELETE FROM process_steps WHERE id = $1", [Number(id)]);

    revalidatePath("/");
    revalidatePath("/api/portfolio");

    return NextResponse.json({ success: true, message: "Process step deleted" });
  } catch (error) {
    console.error("Process step delete error:", error);
    return NextResponse.json({ error: "Failed to delete process step" }, { status: 500 });
  }
}
