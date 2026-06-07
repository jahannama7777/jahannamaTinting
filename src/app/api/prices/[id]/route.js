import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import { getPool } from "@/lib/db";

export async function PUT(req, { params }) {
  const user = await getSessionUser();

  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = params;
  const body = await req.json();
  const { UnitPrice, IsActive } = body;

  try {
    const pool = await getPool();

    await pool.request()
      .input("Id", id)
      .input("UnitPrice", UnitPrice)
      .input("IsActive", IsActive)
      .query(`
        UPDATE dbo.WindowPrices
        SET UnitPrice = @UnitPrice,
            IsActive = @IsActive
        WHERE Id = @Id
      `);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "DB error" }, { status: 500 });
  }
}
