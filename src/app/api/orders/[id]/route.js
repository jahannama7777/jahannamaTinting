import { NextResponse } from "next/server";
import sql from "mssql";
import { getPool } from "@/lib/db";
import { getSessionUser } from "@/lib/session";

export async function PATCH(req, { params }) {
  try {
    const sessionUser = await getSessionUser();

    if (!sessionUser || sessionUser.role !== "admin") {
      return NextResponse.json({ error: "دسترسی ندارید" }, { status: 403 });
    }

    const { id } = await params;  // ← await added
    const { status } = await req.json();

    if (!["approved", "rejected", "pending"].includes(status)) {
      return NextResponse.json({ error: "وضعیت نامعتبر" }, { status: 400 });
    }

    const pool = await getPool();
    await pool
      .request()
      .input("id", sql.Int, id)
      .input("status", sql.NVarChar, status)
      .query(`UPDATE [dbo].[Order] SET status = @status WHERE id = @id`);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Order PATCH Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}