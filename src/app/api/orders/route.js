import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import { getSessionUser } from "@/lib/session";

export async function GET() {
  try {
    const sessionUser = await getSessionUser();
    if (!sessionUser || sessionUser.role !== "admin") {
      return NextResponse.json({ error: "دسترسی ندارید" }, { status: 403 });
    }

    const pool = await getPool();
    const result = await pool.request().query(`
      SELECT 
        o.id, o.userId, o.carModel, o.tintType, o.windows,
        o.appointment, o.notes, o.createdAt, o.status,
        u.name AS fullName,
        u.phone AS phone,
        u.email AS email
      FROM [dbo].[Order] o
      LEFT JOIN [dbo].[Users] u ON u.id = o.userId
      ORDER BY o.createdAt DESC
    `);

    return NextResponse.json(result.recordset);
  } catch (error) {
    console.error("Orders GET Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}