import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import { updateUserProfile } from "@/lib/users"; // تابع آپدیت کاربر در دیتابیس

export async function PUT(req) {
  try {
    const userSession = await getSessionUser();
    if (!userSession || !userSession.userId) {
      return NextResponse.json({ message: "احراز هویت نامعتبر است" }, { status: 401 });
    }

    const updatedData = await req.json();

    // اعتبارسنجی ورودی‌ها (مثلاً چک کردن فرمت ایمیل و شماره تلفن)
    if (!updatedData.name || !updatedData.phone) {
        return NextResponse.json({ message: "نام و شماره تماس الزامی است" }, { status: 400 });
    }
    // می‌توانید فیلترهای بیشتری اضافه کنید

    // آپدیت کاربر در دیتابیس
    const success = await updateUserProfile(userSession.userId, updatedData);

    if (!success) {
      return NextResponse.json({ message: "خطا در به‌روزرسانی پروفایل" }, { status: 500 });
    }

    return NextResponse.json({ message: "پروفایل با موفقیت به‌روزرسانی شد" });

  } catch (error) {
    console.error("API Error - PUT /api/user/profile/update:", error);
    return NextResponse.json({ message: "خطا در سرور" }, { status: 500 });
  }
}
