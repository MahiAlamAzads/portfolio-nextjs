import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { query } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { getProfile } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const profile = await getProfile();
  return NextResponse.json({ success: true, data: profile });
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const {
      full_name,
      headline_line1,
      headline_line2,
      status_text,
      subheadline,
      bio,
      email,
      phone,
      location,
      github_url,
      linkedin_url,
      website_url,
      years_experience,
      projects_count,
      clients_count,
      avatar_url,
    } = body;

    await query(
      `UPDATE profile
       SET full_name = $1,
           headline_line1 = $2,
           headline_line2 = $3,
           status_text = $4,
           subheadline = $5,
           bio = $6,
           email = $7,
           phone = $8,
           location = $9,
           github_url = $10,
           linkedin_url = $11,
           website_url = $12,
           years_experience = $13,
           projects_count = $14,
           clients_count = $15,
           avatar_url = $16,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = 1`,
      [
        full_name,
        headline_line1,
        headline_line2,
        status_text,
        subheadline,
        bio,
        email,
        phone,
        location,
        github_url,
        linkedin_url,
        website_url,
        years_experience,
        projects_count,
        clients_count,
        avatar_url || "/assets/imgs/mahi-avatar.png",
      ]
    );

    revalidatePath("/");
    revalidatePath("/api/portfolio");

    return NextResponse.json({ success: true, message: "Profile updated successfully" });
  } catch (error) {
    console.error("Profile update error:", error);
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 });
  }
}
