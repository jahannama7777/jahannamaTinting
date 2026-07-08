import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// تابع کمکی برای تبدیل اعداد فارسی به انگلیسی
function toEnglishDigits(str) {
  return str.replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    let date = searchParams.get("date");

    if (!date) {
      return NextResponse.json({ error: "Date is required" }, { status: 400 });
    }

    // تبدیل تاریخ فارسی به انگلیسی برای دیتابیس
    const englishDate = toEnglishDigits(decodeURIComponent(date));
    console.log("Searching for date:", englishDate);

    // واکشی رزروها از جدول Order (یا هر جدولی که دارید)
    const reservedSlots = await prisma.order.findMany({
      where: {
        appointment: {
          contains: englishDate, // جستجوی تاریخ در فیلد رشته‌ای
        },
      },
      select: {
        appointment: true,
      },
    });

    // استخراج فقط بخش ساعت از فیلد appointment
    // فرض می‌کنیم فرمت ذخیره شده "1403/02/10 - 14:30" است
    const times = reservedSlots.map(slot => {
      const parts = slot.appointment.split(" - ");
      return parts.length > 1 ? parts[1].trim() : null;
    }).filter(Boolean);

    return NextResponse.json(times);
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
