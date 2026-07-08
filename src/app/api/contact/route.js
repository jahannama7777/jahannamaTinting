import { NextResponse } from "next/server";
import sql from "mssql";

// مدیریت اتصال به دیتابیس (پیشنهاد می‌شود این بخش در یک فایل جداگانه مدیریت شود)
let pool = null;

async function initializePool() {
  if (!pool) {
    try {
      // فرض بر این است که DATABASE_URL در متغیرهای محیطی شما تنظیم شده است.
      pool = await sql.connect(process.env.DATABASE_URL);
      console.log("Database connected successfully");
    } catch (error) {
      console.error("Database connection failed:", error);
      // در صورت بروز خطا، pool همچنان null باقی می‌ماند تا دوباره تلاش شود.
      pool = null; // اطمینان از null بودن pool در صورت خطا
    }
  }
  return pool;
}

export async function POST(req) {
  try {
    const { fullName, phoneNumber, message } = await req.json();
    const dbPool = await initializePool();

    if (!dbPool) {
      return NextResponse.json({ error: "عدم اتصال به دیتابیس" }, { status: 500 });
    }

    // اضافه کردن ستون CreatedAt و استفاده از GETDATE() برای ثبت زمان
    await dbPool.request()
      .input("name", sql.NVarChar, fullName)
      .input("phone", sql.NVarChar, phoneNumber)
      .input("msg", sql.NVarChar, message)
      .query("INSERT INTO ContactMessages (FullName, PhoneNumber, MessageBody, CreatedAt) VALUES (@name, @phone, @msg, GETDATE())");

    return NextResponse.json({ message: "پیام شما با موفقیت ارسال شد" }, { status: 200 });
  } catch (error) {
    console.error("Error in POST /api/contact:", error);
    return NextResponse.json({ error: "خطا در ارسال پیام" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const dbPool = await initializePool();

    if (!dbPool) {
      return NextResponse.json({ error: "عدم اتصال به دیتابیس" }, { status: 500 });
    }

    // کوئری برای دریافت پیام‌ها
    const result = await dbPool.request()
      .query("SELECT Id, FullName, PhoneNumber, MessageBody, CreatedAt FROM ContactMessages ORDER BY CreatedAt DESC");

    // نتیجه کوئری در mssql معمولاً در result.recordset قرار دارد.
    // خطای "contactMessages.data.map is not a function" نشان می‌دهد که شاید `result.data` را صدا زدید
    // به جای `result.recordset`.
    if (result && result.recordset) {
      // در صورت نیاز به تبدیل تاریخ شمسی در سمت سرور:
      // const moment = require('moment-jalaali'); // اطمینان از نصب بودن کتابخانه
      // const formattedResult = result.recordset.map(row => ({
      //   ...row,
      //   CreatedAt: moment(row.CreatedAt).format('jYYYY/jM/jD HH:mm')
      // }));
      // return NextResponse.json(formattedResult, { status: 200 });

      // در غیر این صورت، مستقیماً recordset را برگردانید.
      return NextResponse.json(result.recordset, { status: 200 });
    } else {
      // اگر result.recordset وجود نداشت، یک آرایه خالی برگردانید یا خطا دهید.
      console.warn("Received unexpected result format from database query.");
      return NextResponse.json([], { status: 200 }); // یا { error: "قالب نامعتبر پاسخ دیتابیس" }, { status: 500 }
    }

  } catch (error) {
    console.error("Error in GET /api/contact:", error);
    return NextResponse.json({ error: "خطا در دریافت پیام‌ها" }, { status: 500 });
  }
}
