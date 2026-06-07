"use client";

import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="bg-black text-white">

      {/* Hero */}
      <section className="relative py-32 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 to-transparent" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <h1 className="text-5xl font-black mb-6">درباره جهان نما</h1>
          <p className="text-zinc-400 leading-8">
            ما با بیش از ۱۰ سال تجربه در زمینه اجرای حرفه‌ای دودی شیشه خودرو،
            کیفیت، دقت و رضایت مشتری را در اولویت قرار داده‌ایم.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

          <div>
            <h2 className="text-3xl font-bold mb-6">تخصص ما چیست؟</h2>
            <p className="text-zinc-400 leading-8 mb-6">
              استفاده از برندهای معتبر جهانی مانند Llumar،
              نصب دقیق بدون حباب و گرد و غبار،
              و ارائه ضمانت کیفیت از ویژگی‌های خدمات ماست.
            </p>

            <ul className="space-y-3 text-zinc-300">
              <li>✅ استفاده از فیلم‌های اورجینال</li>
              <li>✅ نصب حرفه‌ای بدون موج و حباب</li>
              <li>✅ ضمانت کیفیت اجرا</li>
              <li>✅ تحویل سریع و دقیق</li>
            </ul>
          </div>

          <div className="relative h-[400px] rounded-3xl overflow-hidden">
            <Image
              src="/pic/about.jpg"
              alt="About"
              fill
              className="object-cover"
            />
          </div>

        </div>
      </section>

    </main>
  );
}
