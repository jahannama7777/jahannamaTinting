import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session"; // تابع گرفتن سشن کاربر
import { getUserById, getUserByPhone } from "@/lib/users"; // توابع دیتابیس برای گرفتن کاربر

export async function GET() {
  try {
    const userSession = await getSessionUser(); // این تابع باید کاربر رو از سشن بگیره

    if (!userSession || !userSession.userId) { // یا هر شناسه دیگری که در سشن ذخیره می‌کنید
      return NextResponse.json({ message: "کاربر وارد نشده است" }, { status: 401 });
    }

    // اینجا باید کاربر را با ID یا اطلاعات دیگر از سشن از دیتابیس بگیرید
    // فرض می‌کنیم تابعی به نام getUserById داریم که user.userId را می‌گیرد
    const user = await getUserById(userSession.userId); 

    if (!user) {
      return NextResponse.json({ message: "کاربر یافت نشد" }, { status: 404 });
    }

    // اطلاعات حساس (مثل پسورد) را برگردانید
    const { password, ...userData } = user;
    return NextResponse.json(userData);

  } catch (error) {
    console.error("API Error - GET /api/user/profile:", error);
    return NextResponse.json({ message: "خطا در سرور" }, { status: 500 });
  }
}
