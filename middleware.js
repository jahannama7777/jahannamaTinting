import { NextResponse } from 'next/server'

export function middleware(req) {
  // فعلاً اجازه عبور به همه داده می‌شود تا پروژه ران شود
  // بعد از ساخت بخش لاگین ادمین با MSSQL، اینجا را کامل می‌کنیم
  return NextResponse.next()
}

// تنظیمات مسیرهایی که میدل‌ور روی آن‌ها حساس است
export const config = {
  matcher: ['/admin/:path*'],
}
