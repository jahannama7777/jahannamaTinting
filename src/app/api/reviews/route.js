import { NextResponse } from "next/server";
import sql from "mssql";
// تنظیمات دیتابیس خود را اینجا وارد کنید یا از فایل ثابت بخوانید
const dbConfig = { /* ... */ }; 

export async function POST(req) {
  try {
    const { name, rate, comment } = await req.json();
    const pool = await sql.connect(dbConfig);
    
    await pool.request()
      .input("name", sql.NVarChar, name)
      .input("rate", sql.Int, rate)
      .input("comment", sql.NVarChar, comment)
      .query("INSERT INTO Testimonials (name, rate, comment, status) VALUES (@name, @rate, @comment, 'pending')");

    return NextResponse.json({ message: "نظر شما ثبت شد و پس از تایید نمایش داده می‌شود." });
  } catch (error) {
    return NextResponse.json({ error: "خطا در ثبت نظر" }, { status: 500 });
  }
}
