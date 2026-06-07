// app/api/user-info/route.js
import { NextResponse } from "next/server";
import sql from "mssql";
import { getPool } from "@/lib/db";
import { getSessionUser } from "@/lib/session";

export async function GET() {
  try {
    const sessionUser = await getSessionUser();

    if (!sessionUser) {
      return NextResponse.json({ error: "کاربر وارد نشده است" }, { status: 401 });
    }

    const pool = await getPool();
    const result = await pool
      .request()
      .input("id", sql.Int, sessionUser.id)
      .query(`
        SELECT TOP 1 id, name, email, phone, role
        FROM [dbo].[Users]
        WHERE id = @id
      `);

    if (!result.recordset.length) {
      return NextResponse.json({ error: "اطلاعات کاربر یافت نشد" }, { status: 404 });
    }

    return NextResponse.json(result.recordset[0]);
  } catch (error) {
    console.error("Account GET Error:", error);
    return NextResponse.json({ error: error.message || "خطای سرور" }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const sessionUser = await getSessionUser();

    if (!sessionUser) {
      return NextResponse.json({ error: "کاربر وارد نشده است" }, { status: 401 });
    }

    const body = await req.json();
    const name = body.name?.trim() || "";
    const phone = body.phone?.trim() || "";

    if (!name || !phone) {
      return NextResponse.json({ error: "نام و شماره موبایل الزامی است" }, { status: 400 });
    }

    const pool = await getPool();
    await pool
      .request()
      .input("id", sql.Int, sessionUser.id)
      .input("name", sql.NVarChar, name)
      .input("phone", sql.NVarChar, phone)
      .query(`
        UPDATE [dbo].[Users]
        SET name = @name, phone = @phone
        WHERE id = @id
      `);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Account PUT Error:", error);
    return NextResponse.json({ error: error.message || "خطای سرور" }, { status: 500 });
  }
}