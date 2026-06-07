import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import sql from "mssql";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const body = await req.json();

    const name = (body.name || "").trim();
    const email = (body.email || "").trim().toLowerCase();
    const phone = (body.phone || "").trim();
    const password = body.password || "";
    const confirmPassword = body.confirmPassword || "";

    if (!name || !email || !password || !confirmPassword) {
      return NextResponse.json(
        { error: "نام، ایمیل، رمز عبور و تکرار رمز عبور الزامی است" },
        { status: 400 }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { error: "رمز عبور و تکرار آن یکسان نیستند" },
        { status: 400 }
      );
    }

    const pool = await getPool();

    const exists = await pool
      .request()
      .input("email", sql.NVarChar, email)
      .query("SELECT id FROM dbo.Users WHERE email = @email");

    if (exists.recordset.length) {
      return NextResponse.json(
        { error: "این ایمیل قبلاً ثبت شده است" },
        { status: 400 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

        await pool
      .request()
      .input("name", sql.NVarChar, name)
      .input("email", sql.NVarChar, email)
      .input("phone", sql.NVarChar, phone || null)
      .input("passwordHash", sql.NVarChar, passwordHash)
      .input("createdAt", sql.DateTime2, new Date()) // اضافه کردن زمان فعلی
      .query(`
        INSERT INTO dbo.Users (name, email, phone, passwordHash, role, createdAt)
        VALUES (@name, @email, @phone, @passwordHash, 'user', @createdAt)
      `);
    return NextResponse.json({ message: "ثبت‌نام با موفقیت انجام شد" }, { status: 201 });
  } catch (error) {
    console.error("REGISTER_ERROR:", error);
    return NextResponse.json({ error: "خطای سرور" }, { status: 500 });
  }
}
