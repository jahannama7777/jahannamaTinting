"use client";

export default function ContactPage() {
  return (
    <main className="bg-black text-white">

      {/* Hero */}
      <section className="py-32 text-center border-b border-white/10">
        <h1 className="text-5xl font-black mb-6">تماس با ما</h1>
        <p className="text-zinc-400">
          برای رزرو یا مشاوره با ما در ارتباط باشید
        </p>
      </section>

      {/* Contact Info */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">

          {/* Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-2">📞 شماره تماس</h3>
              <p className="text-zinc-400">0912-000-0000</p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-2">📍 آدرس</h3>
              <p className="text-zinc-400">
                تهران، خیابان مثال، پلاک ۱۲۳
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-2">💬 واتساپ</h3>
              <a
                href="https://wa.me/989120000000"
                target="_blank"
                className="text-amber-400 hover:underline"
              >
                ارسال پیام مستقیم
              </a>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="h-[400px] bg-zinc-800 rounded-3xl flex items-center justify-center text-zinc-500">
            نقشه گوگل اینجا قرار می‌گیرد
          </div>

        </div>
      </section>

    </main>
  );
}
