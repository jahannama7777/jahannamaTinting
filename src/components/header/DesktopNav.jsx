"use client"; // برای اطمینان از اینکه client-side rendering کار کند

import Link from "next/link";
import { Home } from "lucide-react"; // وارد کردن آیکون Home

// تعریف آیتم‌های ناوبری
const navItems = [
  // آیتم "خانه" فقط با آیکون و لینک
  { href: "/", icon: Home, isIconOnly: true },
  // آیتم‌های دیگر که فقط متن دارند
  { name: "نمونه کار", href: "/#gallerySec" },
  { name: "درباره ما", href: "/about" },
  { name: "تماس با ما", href: "/contact" },
];

export default function DesktopNav() {
  return (
    <nav className="hidden items-center gap-5 lg:flex">
      {navItems.map((item) => (
        <Link
          key={item.href} // استفاده از href به عنوان کلید منحصر به فرد
          href={item.href}
          // اضافه کردن کلاس های flex و items-center برای تراز عمودی آیکون و متن
          className={`group relative flex items-center text-sm font-bold text-zinc-300 transition-colors hover:text-white ${
            item.isIconOnly ? "w-10 h-10 justify-center" : "" // اگر فقط آیکون است، عرض و ارتفاع ثابت و مرکز چین شود
          }`}
        >
          {/* نمایش آیکون در صورت وجود */}
          {item.icon && <item.icon className={`h-5 w-5 text-amber-400 hover:text-white duration-400 ${item.isIconOnly ? "" : "mr-1"}`} />} {/* اگر فقط آیکون است، فاصله نگیرد */}

          {/* نمایش متن در صورت عدم وجود آیکون یا اگر isIconOnly درست نباشد (برای هماهنگی) */}
          {!item.isIconOnly && item.name && (
            <>
              {item.name}
              <span className="absolute -bottom-1 left-1/2 h-0.5 w-0 bg-amber-500 transition-all duration-300 group-hover:left-0 group-hover:w-full" />
            </>
          )}
        </Link>
      ))}
    </nav>
  );
}
