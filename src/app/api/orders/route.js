import { NextResponse } from "next/server";
import sql from "mssql";
import { getPool } from "@/lib/db";
import { getSessionUser } from "@/lib/session";

function toEnglishDigits(str) {
  if (!str) return str;
  return str.replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
}

/* ===============================
   ثبت سفارش
================================ */
export async function POST(request) {
  try {
    const sessionUser = await getSessionUser();

    if (!sessionUser) {
      return NextResponse.json(
        { error: "لطفا ابتدا وارد شوید" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { carModel, tintType, windows, appointment, notes } = body;

    const cleanAppointment = toEnglishDigits(appointment);

    const pool = await getPool();

    /* ثبت سفارش */
    const orderResult = await pool.request()
      .input("userId", sql.Int, sessionUser.id)
      .input("fullName", sql.NVarChar, sessionUser.name || "کاربر سایت")
      .input("phone", sql.NVarChar, sessionUser.phone || "")
      .input("carModel", sql.NVarChar, carModel)
      .input("tintType", sql.NVarChar, tintType)
      .input("windows", sql.NVarChar, windows)
      .input("appointment", sql.NVarChar, cleanAppointment)
      .input("notes", sql.NVarChar, notes || "")
      .input("status", sql.NVarChar, "pending")
      .query(`
        INSERT INTO [dbo].[Order]
        (userId, fullName, phone, carModel, tintType, windows, appointment, notes, status, createdAt)
        OUTPUT INSERTED.Id
        VALUES
        (@userId, @fullName, @phone, @carModel, @tintType, @windows, @appointment, @notes, @status, GETDATE())
      `);

    const orderId = orderResult.recordset[0].Id;

    /* ثبت نوتیفیکیشن برای ادمین */
    await pool.request()
      .input("title", sql.NVarChar, "سفارش جدید ثبت شد")
      .input(
        "message",
        sql.NVarChar,
        `رزرو جدید برای خودرو ${carModel} ثبت شد`
      )
      .input("type", sql.NVarChar, "order")
      .input("targetId", sql.Int, orderId)
      .input("isRead", sql.Bit, 0)
      .query(`
        INSERT INTO dbo.Notifications
        (Title, Message, Type, TargetId, IsRead, CreatedAt)
        VALUES
        (@title, @message, @type, @targetId, @isRead, GETDATE())
      `);

    return NextResponse.json(
      { message: "رزرو با موفقیت ثبت شد" },
      { status: 201 }
    );

  } catch (error) {
    console.error("Order POST Error:", error);

    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

/* ===============================
   دریافت لیست سفارشات
================================ */
export async function GET() {
  try {
    const sessionUser = await getSessionUser();

    if (!sessionUser || sessionUser.role !== "admin") {
      return NextResponse.json(
        { error: "دسترسی غیرمجاز" },
        { status: 403 }
      );
    }

    const pool = await getPool();

    const result = await pool.request().query(`
      SELECT *
      FROM [dbo].[Order]
      ORDER BY createdAt DESC
    `);

    return NextResponse.json(result.recordset);

  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
