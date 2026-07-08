import { prisma } from './prisma';

// پیدا کردن کاربر با شناسه
export async function getUserById(id) {
  try {
    return await prisma.user.findUnique({
      where: { id: parseInt(id) },
    });
  } catch (error) {
    console.error("Error in getUserById:", error);
    return null;
  }
}

// پیدا کردن کاربر با شماره تلفن
export async function getUserByPhone(phone) {
  try {
    return await prisma.user.findUnique({
      where: { phone: phone },
    });
  } catch (error) {
    console.error("Error in getUserByPhone:", error);
    return null;
  }
}

// آپدیت پروفایل کاربر
export async function updateUserProfile(id, data) {
  try {
    return await prisma.user.update({
      where: { id: parseInt(id) },
      data: {
        name: data.name,
        email: data.email,
        // سایر فیلدهایی که در اسکیما داری
      },
    });
  } catch (error) {
    console.error("Error in updateUserProfile:", error);
    throw error;
  }
}
