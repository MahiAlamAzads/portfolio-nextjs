import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, message } = body;

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { success: false, error: "A valid email address is required." },
        { status: 400 }
      );
    }

    const trimmedMsg = (message && typeof message === "string") ? message.trim() : "Interested in opportunities / connecting via portfolio";

    await query(
      `INSERT INTO contact_messages (email, message)
       VALUES ($1, $2)`,
      [email.trim(), trimmedMsg]
    );

    return NextResponse.json({
      success: true,
      message: "Your message has been sent successfully! I will reply shortly.",
    });
  } catch (error) {
    console.error("API error in /api/contact:", error);
    return NextResponse.json(
      { success: false, error: "Failed to submit message. Please try again." },
      { status: 500 }
    );
  }
}
