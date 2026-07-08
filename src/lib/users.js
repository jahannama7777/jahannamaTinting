import { prisma } from "./prisma";

/**
 * پیدا کردن کاربر بر اساس شناسه (ID)
 */
export async function getUserById(id) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) }, // اگر ID در MSSQL عددی (Int) است
    });
    return user;
  } catch (error) {
    console.error("Error in getUserById:", error);
    return null;
  }
}

/**
 * پیدا کردن کاربر بر اساس شماره تلفن
 */
export async function getUserByPhone(phone) {
  try {
    const user = await prisma.user.findUnique({
      where: { phone: phone },
    });
    return user;
  } catch (error) {
    console.error("Error in getUserByPhone:", error);
    return null;
  }
}

/**
 * به‌روزرسانی پروفایل کاربر
 */
export async function updateUserProfile(id, data) {
  try {
    const updatedUser = await prisma.user.update({
      where: { id: parseInt(id) },
      data: {
        name: data.name,
        phone: data.phone,
        // اگر فیلدهای دیگری مثل ایمیل داری اینجا اضافه کن
      },
    });
    return !!updatedUser; // اگر آپدیت شد true برمی‌گرداند
  } catch (error) {
    console.error("Error in updateUserProfile:", error);
    return false;
  }
}
