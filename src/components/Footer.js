"use client";

import { useState, useEffect } from "react";
import {
  Camera,
  Send,
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function Footer() {
  const [settings, setSettings] = useState(null);
  const [tintLevel, setTintLevel] = useState(55);

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then(setSettings)
      .catch(() => {});
  }, []);

  return (
    <footer
      className="relative overflow-hidden bg-zinc-950 text-white"
      dir="rtl"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.10),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.10),transparent_35%)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-16">
        {/* Tint Simulator */}
        <section className="mb-14 rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl md:p-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            {/* Text */}
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs text-amber-400">
                <Sparkles size={14} />
                شبیه‌ساز میزان تیرگی شیشه
              </div>

              <h3 className="text-2xl font-black leading-tight md:text-3xl">
                تیرگی مناسب خودروی خود را قبل از نصب ببینید
              </h3>

              <p className="max-w-xl text-sm leading-7 text-zinc-400">
                میزان دودی بودن شیشه را تنظیم کنید و ببینید چقدر از نور آسمان
                عبور می‌کند.
              </p>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span>شفاف‌تر</span>

                  <span className="font-bold text-amber-400">
                    {tintLevel}% تیرگی
                  </span>

                  <span>دودی‌تر</span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="90"
                  value={tintLevel}
                  onChange={(e) => setTintLevel(Number(e.target.value))}
                  className="w-full cursor-pointer accent-amber-500"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#calculator"
                  className="rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-amber-400"
                >
                  رزرو با همین درصد
                </a>

                <span className="rounded-xl border border-white/10 bg-black/20 px-5 py-3 text-sm text-zinc-300">
                  عبور نور تقریبی: {100 - tintLevel}%
                </span>
              </div>
            </div>

            {/* Window Simulator */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
              {/* Window Image */}
              <img
                src="/pic/window-simulator.png"
                alt="window tint simulator"
                className="h-85 w-full object-cover"
              />

              {/* Tint Layer */}
              <div
                className="absolute inset-0 transition-all duration-300"
                style={{
                  background: `rgba(0,0,0,${tintLevel / 100})`,
                }}
              />

              {/* Light reflection */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/30" />

              {/* label */}
              <div className="absolute bottom-4 right-4 rounded-xl border border-amber-500/30 bg-black/60 px-4 py-2 backdrop-blur-md">
                <p className="text-[10px] font-bold tracking-wide text-amber-400">
                  پیش‌نمایش شیشه دودی
                </p>
                <p className="text-[10px] text-zinc-400">
                  شبیه‌سازی زنده تیرگی شیشه
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer Main */}
        <div className="grid gap-10 border-t border-white/10 pt-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-xl font-black text-amber-500">
              {settings?.footerTitle || "Tint a Car"}
            </h3>

            <p className="text-sm leading-7 text-zinc-400">
              {settings?.footerDescription || "مرکز تخصصی نصب شیشه دودی خودرو"}
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold">دسترسی سریع</h4>

            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <a href="/about" className="hover:text-amber-400">
                  درباره ما
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-amber-400">
                  ارتباط با ما
                </a>
              </li>
              <li>
                <a href="#gallerySec" className="hover:text-amber-400">
                  نمونه‌کارها
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-amber-400">
                  رزرو نوبت
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold">ارتباط با ما</h4>

            <div className="space-y-3 text-sm text-zinc-400">
              {settings?.phone && (
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-amber-400" />
                  {settings.phone}
                </div>
              )}

              {settings?.address && (
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-amber-400" />
                  {settings.address}
                </div>
              )}

              {settings?.email && (
                <div className="flex items-center gap-2">
                  <span className="text-amber-400">@</span>
                  {settings.email}
                </div>
              )}

              {settings?.workHours && (
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-amber-400" />
                  {settings.workHours}
                </div>
              )}
            </div>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold">شبکه‌های اجتماعی</h4>

            <div className="flex gap-3">
              {settings?.instagram && (
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition hover:bg-amber-500 hover:text-black"
                >
                  <Camera size={18} />
                </a>
              )}

              {settings?.telegram && (
                <a
                  href={settings.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition hover:bg-sky-400 hover:text-black"
                >
                  <Send size={18} />
                </a>
              )}
            </div>

            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm text-zinc-300">
              <div className="mb-2 flex items-center gap-2 text-amber-400">
                <ShieldCheck size={16} />
                ضمانت نصب
              </div>
              خدمات با ضمانت و متریال باکیفیت
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-zinc-600">
          © {new Date().getFullYear()} {settings?.footerTitle || "Tint a Car"} —
          تمامی حقوق محفوظ است
        </div>
      </div>
    </footer>
  );
}
