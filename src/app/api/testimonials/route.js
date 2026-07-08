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

        // 1️⃣ ثبت نظر و گرفتن ID آن
        const result = await pool.request()
            .input("name", sql.NVarChar, name)
            .input("text", sql.NVarChar, text)
            .input("rating", sql.Int, rating)
            .query(`
                INSERT INTO Testimonial (name, text, rating, isActive, createdAt)
                OUTPUT INSERTED.id
                VALUES (@name, @text, @rating, 0, GETDATE())
            `);

        const testimonialId = result.recordset[0].id;

        // 2️⃣ ثبت اعلان برای ادمین
        await pool.request()
            .input("title", sql.NVarChar, "نظر جدید ثبت شد")
            .input("message", sql.NVarChar, `کاربر ${name} یک نظر جدید ثبت کرد`)
            .input("type", sql.NVarChar, "comment")
            .input("targetId", sql.Int, testimonialId)
            .input("isRead", sql.Bit, 0)
            .query(`
                INSERT INTO Notifications (Title, Message, Type, TargetId, IsRead, CreatedAt)
                VALUES (@title, @message, @type, @targetId, @isRead, GETDATE())
            `);

        return NextResponse.json(
            { message: "نظر شما با موفقیت ثبت شد." },
            { status: 201 }
        );

    } catch (error) {
        console.error("Database Error:", error);
        return NextResponse.json(
            { error: "خطا در ثبت نظر" },
            { status: 500 }
        );
    }
}
