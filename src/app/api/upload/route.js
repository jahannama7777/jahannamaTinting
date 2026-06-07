import { writeFile, mkdir } from 'fs/promises';
import { NextResponse } from 'next/server';
import path from 'path';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json({ error: "فایلی دریافت نشد" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // تعیین مسیر ذخیره سازی در پوشه public
    const uploadDir = path.join(process.cwd(), 'public/uploads');
    
    // ایجاد پوشه اگر وجود نداشته باشد
    await mkdir(uploadDir, { recursive: true });

    // نام‌گذاری فایل (جلوگیری از اسم تکراری)
    const uniqueName = Date.now() + "-" + file.name;
    const filePath = path.join(uploadDir, uniqueName);

    await writeFile(filePath, buffer);
    
    // بازگرداندن آدرس برای ذخیره در MSSQL
    return NextResponse.json({ url: `/uploads/${uniqueName}` });

  } catch (error) {
    return NextResponse.json({ error: "خطا در آپلود" }, { status: 500 });
  }
}
