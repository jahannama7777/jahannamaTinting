import { NextResponse } from "next/server";
import sql from "mssql";
import { getPool } from "@/lib/db";
import { getSessionUser } from "@/lib/session";

// ویرایش کامل نظر (نام، متن، امتیاز، وضعیت)
export async function PUT(req, { params }) {
  const sessionUser = await getSessionUser();
  if (!sessionUser || sessionUser.role !== "admin")
    return NextResponse.json({ error: "دسترسی ندارید" }, { status: 403 });

  const { id } = await params;
  const { name, text, rating, isActive } = await req.json();
  const pool = await getPool();
  await pool.request()
    .input("id", sql.Int, id)
    .input("name", sql.NVarChar, name)
    .input("text", sql.NVarChar, text)
    .input("rating", sql.Int, rating ?? 5)
    .input("isActive", sql.Bit, isActive ?? 1)
    .query(`UPDATE [dbo].[Testimonial] SET name=@name, text=@text, rating=@rating, isActive=@isActive WHERE id=@id`);
  return NextResponse.json({ success: true });
}

// تایید سریع نظر (تغییر فقط وضعیت isActive)
export async function PATCH(req, { params }) {
  const sessionUser = await getSessionUser();
  if (!sessionUser || sessionUser.role !== "admin")
    return NextResponse.json({ error: "دسترسی ندارید" }, { status: 403 });

  const { id } = await params;
  const { isActive } = await req.json();
  const pool = await getPool();
  await pool.request()
    .input("id", sql.Int, id)
    .input("isActive", sql.Bit, isActive)
    .query(`UPDATE [dbo].[Testimonial] SET isActive=@isActive WHERE id=@id`);
  return NextResponse.json({ success: true });
}

// حذف نظر
export async function DELETE(req, { params }) {
  const sessionUser = await getSessionUser();
  if (!sessionUser || sessionUser.role !== "admin")
    return NextResponse.json({ error: "دسترسی ندارید" }, { status: 403 });

  const { id } = await params;
  const pool = await getPool();
  await pool.request().input("id", sql.Int, id)
    .query(`DELETE FROM [dbo].[Testimonial] WHERE id=@id`);
  return NextResponse.json({ success: true });
}
