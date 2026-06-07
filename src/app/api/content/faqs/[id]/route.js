import { NextResponse } from "next/server";
import sql from "mssql";
import { getPool } from "@/lib/db";
import { getSessionUser } from "@/lib/session";

export async function PUT(req, { params }) {
  const sessionUser = await getSessionUser();
  if (!sessionUser || sessionUser.role !== "admin")
    return NextResponse.json({ error: "دسترسی ندارید" }, { status: 403 });

  const { id } = await params;
  const { question, answer, sortOrder, isActive } = await req.json();
  const pool = await getPool();
  await pool.request()
    .input("id", sql.Int, id)
    .input("question", sql.NVarChar, question)
    .input("answer", sql.NVarChar, answer)
    .input("sortOrder", sql.Int, sortOrder ?? 0)
    .input("isActive", sql.Bit, isActive ?? 1)
    .query(`UPDATE [dbo].[Faq] SET question=@question, answer=@answer, sortOrder=@sortOrder, isActive=@isActive WHERE id=@id`);
  return NextResponse.json({ success: true });
}

export async function DELETE(req, { params }) {
  const sessionUser = await getSessionUser();
  if (!sessionUser || sessionUser.role !== "admin")
    return NextResponse.json({ error: "دسترسی ندارید" }, { status: 403 });

  const { id } = await params;
  const pool = await getPool();
  await pool.request().input("id", sql.Int, id)
    .query(`DELETE FROM [dbo].[Faq] WHERE id=@id`);
  return NextResponse.json({ success: true });
}