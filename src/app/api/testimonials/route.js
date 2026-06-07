import { NextResponse } from "next/server";
import sql from "mssql";

const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    server: process.env.DB_SERVER,
    pool: { max: 10, min: 0, idleTimeoutMillis: 30000 },
    options: { encrypt: true, trustServerCertificate: true }
};

export async function POST(req) {
    try {
        const body = await req.json();
        const { name, text, rating } = body;

        const pool = await sql.connect(dbConfig);
        await pool.request()
            .input("name", sql.NVarChar, name)
            .input("text", sql.NVarChar, text)
            .input("rating", sql.Int, rating)
            // isActive به صورت پیش‌فرض False باشد تا ادمین تایید کند
            .query("INSERT INTO Testimonial (name, text, rating, isActive, createdAt) VALUES (@name, @text, @rating, 0, GETDATE())");

        return NextResponse.json({ message: "نظر شما با موفقیت ثبت شد." }, { status: 201 });
    } catch (error) {
        console.error("Database Error:", error);
        return NextResponse.json({ error: "خطا در ثبت نظر" }, { status: 500 });
    }
}
