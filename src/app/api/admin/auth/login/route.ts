import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { query } from "@/lib/db";
import { signAdminToken, COOKIE_NAME } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    if (!username || !password) {
      return NextResponse.json(
        { success: false, error: "Username and password are required." },
        { status: 400 }
      );
    }

    interface AdminUserRecord {
      id: number;
      username: string;
      password_hash: string;
    }

    const users = await query<AdminUserRecord>(
      "SELECT * FROM admin_users WHERE username = $1 LIMIT 1",
      [username.trim()]
    );

    if (users.length === 0) {
      return NextResponse.json(
        { success: false, error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const admin = users[0];
    const match = await bcrypt.compare(password, admin.password_hash);
    if (!match) {
      return NextResponse.json(
        { success: false, error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const token = await signAdminToken({
      userId: admin.id,
      username: admin.username,
    });

    const response = NextResponse.json({
      success: true,
      user: { id: admin.id, username: admin.username },
    });

    const isHttps = req.nextUrl.protocol === "https:";

    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: isHttps,
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { success: false, error: "Authentication failed." },
      { status: 500 }
    );
  }
}
