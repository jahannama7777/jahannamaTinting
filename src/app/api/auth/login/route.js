import { NextResponse } from "next/server";
import sql from "mssql";
import bcrypt from "bcryptjs";
import { getPool } from "@/lib/db";
import { setSessionUser } from "@/lib/session";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "ایمیل و رمز عبور الزامی است" },
        { status: 400 }
      );
    }

    const pool = await getPool();

    // ستون‌ها/جدول را با دیتابیس خودت هماهنگ کن:
    // فرض: جدول Users و ستون‌های passwordHash, role
    const result = await pool
      .request()
      .input("email", sql.NVarChar, email)
      .query(`
        SELECT TOP 1
          id,
          name,
          email,
          passwordHash,
          role
        FROM Users
        WHERE email = @email
      `);

    const user = result.recordset?.[0];

    if (!user) {
      return NextResponse.json({ message: "کاربر یافت نشد" }, { status: 401 });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return NextResponse.json({ message: "رمز عبور اشتباه است" }, { status: 401 });
    }

    await setSessionUser({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    return NextResponse.json({
      ok: true,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error("LOGIN_ERROR:", err);
    return NextResponse.json({ message: "خطا در ورود" }, { status: 500 });
  }
}
