import { NextResponse } from "next/server";
import sql from "mssql";
import { getPool } from "@/lib/db";
import { getSessionUser } from "@/lib/session";

export async function DELETE(req, { params }) {
  const sessionUser = await getSessionUser();
  if (!sessionUser || sessionUser.role !== "admin")
    return NextResponse.json({ error: "دسترسی ندارید" }, { status: 403 });

  const { id } = await params;
  const pool = await getPool();
  await pool.request().input("id", sql.Int, id)
    .query(`DELETE FROM [dbo].[Gallery] WHERE id=@id`);
  return NextResponse.json({ success: true });
}