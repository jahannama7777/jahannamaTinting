import { NextResponse } from "next/server";
import sql from "mssql";
import { getPool } from "@/lib/db";
import { getSessionUser } from "@/lib/session";

export async function GET() {
  try {
    const pool = await getPool();
    const result = await pool.request().query(`
      SELECT * FROM dbo.Notifications 
      WHERE IsRead = 0 
      ORDER BY CreatedAt DESC
    `);
    return NextResponse.json(result.recordset);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const { id } = await request.json();
    const pool = await getPool();
    await pool.request()
      .input("id", sql.Int, id)
      .query("UPDATE dbo.Notifications SET IsRead = 1 WHERE Id = @id");
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
