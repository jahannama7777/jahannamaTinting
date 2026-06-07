import { NextResponse } from "next/server";
import sql from "mssql";
import { getPool } from "@/lib/db";
import { getSessionUser } from "@/lib/session";

export async function POST(req) {
  const sessionUser = await getSessionUser();
  if (!sessionUser || sessionUser.role !== "admin")
    return NextResponse.json({ error: "دسترسی ندارید" }, { status: 403 });

  const { question, answer, sortOrder } = await req.json();
  const pool = await getPool();
  await pool.request()
    .input("question", sql.NVarChar, question)
    .input("answer", sql.NVarChar, answer)
    .input("sortOrder", sql.Int, sortOrder || 0)
    .query(`INSERT INTO [dbo].[Faq] (question, answer, sortOrder) VALUES (@question, @answer, @sortOrder)`);
  return NextResponse.json({ success: true });
}