import { NextResponse } from "next/server";
import sql from "mssql";
import { getPool } from "@/lib/db";
import { getSessionUser } from "@/lib/session";

export async function POST(req) {
  const sessionUser = await getSessionUser();
  if (!sessionUser || sessionUser.role !== "admin")
    return NextResponse.json({ error: "دسترسی ندارید" }, { status: 403 });

  const { url, type } = await req.json();
  const pool = await getPool();
  await pool.request()
    .input("url", sql.NVarChar, url)
    .input("type", sql.NVarChar, type || "image")
    .query(`INSERT INTO [dbo].[Gallery] (url, type) VALUES (@url, @type)`);
  return NextResponse.json({ success: true });
}