import { NextResponse } from "next/server";
import sql from "mssql";
import { getPool } from "@/lib/db";
import { getSessionUser } from "@/lib/session";

export async function GET() {
  try {
    const sessionUser = await getSessionUser();
    if (!sessionUser) {
      return NextResponse.json({ error: "وارد نشده‌اید" }, { status: 401 });
    }

    const pool = await getPool();
    const result = await pool
      .request()
      .input("userId", sql.Int, sessionUser.id)
      .query(`
        SELECT 
          o.id, o.carModel, o.tintType, o.windows,
          o.appointment, o.notes, o.createdAt, o.status,
          u.name AS fullName,
          u.phone AS phone
        FROM [dbo].[Order] o
        LEFT JOIN [dbo].[Users] u ON u.id = o.userId
        WHERE o.userId = @userId
        ORDER BY o.createdAt DESC
      `);

    return NextResponse.json(result.recordset);
  } catch (error) {
    console.error("User Orders GET Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}