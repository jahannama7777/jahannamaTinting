import { NextResponse } from "next/server";
import sql from "mssql";
import { getPool } from "@/lib/db";
import { getSessionUser } from "@/lib/session";

export async function POST(req) {
  const sessionUser = await getSessionUser();
  if (!sessionUser || sessionUser.role !== "admin")
    return NextResponse.json({ error: "دسترسی ندارید" }, { status: 403 });

  const { name, text, rating } = await req.json();
  const pool = await getPool();
  await pool.request()
    .input("name", sql.NVarChar, name)
    .input("text", sql.NVarChar, text)
    .input("rating", sql.Int, rating ?? 5)
    .query(`INSERT INTO [dbo].[Testimonial] (name, text, rating) VALUES (@name, @text, @rating)`);
  return NextResponse.json({ success: true });
}