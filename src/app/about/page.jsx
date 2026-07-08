"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { CheckCircle2, ShieldCheck, Sparkles, Clock3, Loader2 } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  // دریافت تنظیمات از دیتابیس
  useEffect(() => {
    async function fetchSettings() {
      try {
        const res = await fetch("/api/settings");
        const data = await res.json();
        setSettings(data);
      } catch (error) {
        console.error("خطا در دریافت تنظیمات:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchSettings();
  }, []);

  const features = [
    {
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
      title: "کیفیت ممتاز",
      desc: "استفاده از متریال درجه‌یک و اجرای دقیق برای بهترین نتیجه."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-amber-400" />,
      title: "ضمانت اجرا",
      desc: "تمام خدمات با تضمین کیفیت و رضایت مشتری ارائه می‌شوند."
    },
    {
      icon: <Clock3 className="w-5 h-5 text-amber-400" />,
      title: "تحویل سریع",
      desc: "نصب حرفه‌ای در کوتاه‌ترین زمان ممکن، بدون افت کیفیت."
    },
  ];

  const points = [
    "استفاده از فیلم‌های اورجینال و استاندارد",
    "نصب کاملاً تمیز بدون حباب و موج",
    "تجربه تخصصی در اجرای دودی خودرو",
    "پشتیبانی و ضمانت کیفیت خدمات"
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-amber-500 animate-spin" />
      </div>
    );
  }

  return (
    <main className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-28 md:py-36">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.16),transparent_35%),linear-gradient(to_bottom,rgba(255,255,255,0.04),transparent)]" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-400/20 bg-amber-400/10 text-amber-300 text-sm mb-6">
            <Sparkles className="w-4 h-4" />
            درباره جهان‌نما
          </span>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6 leading-tight">
            {settings?.AboutHeroTitle || "تخصص، ظرافت و اعتماد در دودی شیشه"}
            <span className="block text-amber-400 mt-2 italic">خودرو</span>
          </h1>

          <p className="max-w-3xl mx-auto text-zinc-400 text-lg md:text-xl leading-9">
            {settings?.AboutHeroSubtitle || 
              "ما با بیش از 18 سال تجربه در اجرای حرفه‌ای دودی شیشه خودرو، خدماتی دقیق و مطابق با استانداردهای روز ارائه می‌دهیم."}
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 md:py-28 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <span className="inline-block text-amber-400 font-bold tracking-widest uppercase text-sm mb-3">
              STORY OF JAHAN NAMA
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {settings?.AboutStoryTitle || "تخصص ما فقط نصب نیست، ساختن کیفیتی ماندگار است."}
            </h2>

            <p className="text-zinc-400 leading-8 mb-8 text-justify">
              {settings?.AboutStoryDescription || 
                "ما در جهان‌نما با تکیه بر تجربه و دقت، از بهترین برندهای جهانی استفاده می‌کنیم. هدف ما جلب رضایت کامل شماست."}
            </p>

            {/* List Points */}
            <ul className="grid sm:grid-cols-2 gap-4 mb-10">
              {points.map((point, index) => (
                <li key={index} className="flex items-center gap-3 text-zinc-300 bg-white/5 p-3 rounded-xl border border-white/5">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
                  <span className="text-sm">{point}</span>
                </li>
              ))}
            </ul>

            {/* Feature Cards */}
            <div className="grid sm:grid-cols-3 gap-4">
              {features.map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 bg-linear-to-br from-white/10 to-transparent p-5 backdrop-blur-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-400/20 flex items-center justify-center mb-3">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-sm mb-2">{item.title}</h3>
                  <p className="text-xs text-zinc-500 leading-5">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Dynamic Image with Glowing Effect */}
          <div className="relative order-1 lg:order-2">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem] bg-amber-500/20 blur-3xl" />
            <div className="relative h-100 md:h-137.5 rounded-[2.5rem] overflow-hidden border border-white/20 shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
              <Image
                src={settings?.heroImage || "/image_gen_408ee161-df36-46df-bf30-58b45b4fd9fd_0.png"}
                alt="دودی شیشه خودرو جهان نما"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
            </div>
          </div>

        </div>
      </section>

      {/* Optional CTA */}
      <section className="py-20 text-center">
        <div className="max-w-4xl mx-auto px-6 bg-amber-500 rounded-[3rem] py-12 shadow-2xl shadow-amber-500/20">
            <h2 className="text-3xl font-black text-black mb-4">آماده تغییر ظاهر خودروی خود هستید؟</h2>
            <p className="text-black/80 mb-8 font-medium">همین حالا برای رزرو وقت و مشاوره رایگان با ما تماس بگیرید.</p>

<Link
  href="/#calculator"
  scroll={false}
  className="bg-black text-white px-10 py-4 rounded-2xl font-bold hover:bg-zinc-900 transition"
>
  رزرو آنلاین
</Link>
        </div>
      </section>
    </main>
  );
}
