import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import { getSessionUser } from "@/lib/session"; // خواندن سشن کاربر لاگین شده
import sql from "mssql";

export async function GET() {
  try {
    // ۱. بررسی لاگین بودن کاربر از روی سشن
    const user = await getSessionUser();
    
    if (!user || !user.phone) {
      // اگر کاربر لاگین نکرده بود، چیزی نشان نده
      return NextResponse.json(null);
    }

    const pool = await getPool();
    const result = await pool.request()
      .input("phone", sql.NVarChar, user.phone)
      .query(`
        SELECT TOP 1 
          fullName, 
          phone, 
          carModel, 
          appointment as appointmentDate, 
          notes, 
          status 
        FROM [dbo].[Order] 
        WHERE phone = @phone 
        ORDER BY createdAt DESC
      `);

    if (result.recordset.length === 0) {
      return NextResponse.json(null);
    }

    return NextResponse.json(result.recordset[0]);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
