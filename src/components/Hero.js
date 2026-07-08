"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Play, Shield, Sun, Eye } from "lucide-react";

export default function Hero() {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [showTint, setShowTint] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef(null);

  // اسکرول ریویل
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0");
        }
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // پارالاکس
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative min-h-screen w-full overflow-hidden bg-black"
      >
        {/* ============ ویدیو پس‌زمینه ============ */}
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            onLoadedData={() => setVideoLoaded(true)}
            className={`h-full w-full object-cover transition-opacity duration-1000 ${
              videoLoaded ? "opacity-100" : "opacity-0"
            }`}
            poster="/hero-fallback.jpg"
          >
            <source src="/hero-bg.mp4" type="video/mp4" />
          </video>

          {/* فال‌بک تصویر */}
          {!videoLoaded && (
            <img
              src="/hero-fallback.jpg"
              alt="car tint"
              className="h-full w-full object-cover"
            />
          )}

          {/* اوورلی مدرج */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90"></div>

          {/* اوورلی تینت شیشه‌ای */}
          <div
            className={`absolute inset-0 bg-gradient-to-br from-amber-900/10 to-purple-900/10 transition-opacity duration-1000 ${
              showTint ? "opacity-100" : "opacity-0"
            }`}
          ></div>
        </div>

        {/* ============ محتوای اصلی ============ */}
        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-4">
          <div className="w-full" dir="rtl">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              {/* بخش چپ - متن */}
              <div className="space-y-8">
                {/* نشان تخصص */}
                <div className="reveal translate-y-8 opacity-0 transition-all duration-700">
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs text-amber-400 backdrop-blur-sm">
                    <Shield size={12} />
                    تخصصی‌ترین مرکز شیشه دودی ایران
                  </span>
                </div>

                {/* عنوان اصلی */}
                <div className="reveal translate-y-8 opacity-0 transition-all delay-200 duration-700">
                  <h1 className="text-4xl font-black leading-tight text-white md:text-6xl lg:text-7xl">
                    محافظت هوشمند
                    <span className="block bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                      با شیشه دودی
                    </span>
                  </h1>
                </div>

                {/* توضیحات */}
                <div className="reveal translate-y-8 opacity-0 transition-all delay-300 duration-700">
                  <p className="max-w-lg text-sm leading-8 text-zinc-300 md:text-base">
                    با جدیدترین تکنولوژی نانو سرامیک، خودروی شما را در برابر
                    اشعه UV، گرمای طاقت‌فرسا و نگاه‌های کنجکاو محافظت می‌کنیم.
                  </p>
                </div>

                {/* دکمه‌ها */}
                <div className="reveal flex translate-y-8 flex-wrap gap-4 opacity-0 transition-all delay-500 duration-700">
                  <a
                    href="#booking"
                    className="group relative overflow-hidden rounded-2xl bg-amber-500 px-8 py-4 text-sm font-bold text-black transition-all hover:bg-amber-400"
                  >
                    <span className="relative z-10">رزرو نوبت رایگان</span>
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-0"></div>
                  </a>

                  <a
                    href="#gallery"
                    className="group flex items-center gap-2 rounded-2xl border border-white/20 px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:border-amber-500/50 hover:bg-white/5"
                  >
                    <Play size={16} className="transition-transform group-hover:scale-110" />
                    مشاهده نمونه کار
                  </a>
                </div>

                {/* آمار */}
                <div className="reveal grid translate-y-8 grid-cols-3 gap-8 border-t border-white/10 pt-8 opacity-0 transition-all delay-700 duration-700">
                  {[
                    { num: "+2500", label: "خودرو نصب شده" },
                    { num: "۱۲ سال", label: "تجربه کاری" },
                    { num: "۹۸٪", label: "رضایت مشتری" },
                  ].map((stat, i) => (
                    <div key={i}>
                      <p className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-2xl font-black text-transparent md:text-3xl">
                        {stat.num}
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* بخش راست - تصویر خودرو با افکت تینت */}
              <div className="reveal hidden translate-y-8 opacity-0 transition-all delay-500 duration-700 lg:block">
                <div className="relative">
                  {/* تصویر اصلی خودرو */}
                  <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
                    <img
                      src="/car-showcase.png"
                      alt="نمونه شیشه دودی"
                      className="w-full"
                    />

                    {/* اوورلی تینت دودی */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/20 mix-blend-multiply"></div>

                    {/* برچسب کیفیت */}
                    <div className="absolute bottom-4 right-4 rounded-xl border border-amber-500/30 bg-black/60 px-4 py-2 backdrop-blur-lg">
                      <p className="text-xs font-bold text-amber-400">
                        Nano Ceramic
                      </p>
                      <p className="text-[10px] text-zinc-500">
                        %۹۹ UV Protection
                      </p>
                    </div>
                  </div>

                  {/* المان تزئینی */}
                  <div className="absolute -left-4 top-1/2 h-32 w-1 rounded-full bg-gradient-to-b from-amber-500 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============ بخش قبل و بعد ============ */}
        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-20">
          <div className="reveal translate-y-8 opacity-0 transition-all delay-1000 duration-700">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
              <div className="grid md:grid-cols-2">
                {/* قبل */}
                <div className="relative p-8 text-center">
                  <span className="absolute right-4 top-4 rounded-full bg-red-500/20 px-3 py-1 text-[10px] text-red-400">
                    قبل
                  </span>
                  <img
                    src="/before.jpg"
                    alt="قبل از نصب"
                    className="mx-auto h-40 rounded-2xl object-cover"
                  />
                  <p className="mt-4 text-xs text-zinc-500">نمای معمولی خودرو</p>
                </div>

                {/* بعد */}
                <div className="relative border-t border-white/10 p-8 text-center md:border-t-0 md:border-r">
                  <span className="absolute right-4 top-4 rounded-full bg-green-500/20 px-3 py-1 text-[10px] text-green-400">
                    بعد
                  </span>
                  <img
                    src="/after.jpg"
                    alt="بعد از نصب"
                    className="mx-auto h-40 rounded-2xl object-cover"
                  />
                  <p className="mt-4 text-xs text-zinc-500">
                    بعد از نصب شیشه دودی حرفه‌ای
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============ اسکرول ایندیکیتور ============ */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown size={20} className="text-zinc-500" />
        </div>
      </section>

      {/* ============ بخش مزایا (قسمت دوم هیرو) ============ */}
      <section className="bg-gradient-to-b from-black to-zinc-950 py-24">
        <div className="mx-auto max-w-6xl px-4" dir="rtl">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: <Sun size={24} />,
                title: "محافظت UV",
                desc: "جلوگیری از ۹۹٪ اشعه مضر فرابنفش و محافظت از سلامتی سرنشینان",
              },
              {
                icon: <Eye size={24} />,
                title: "حریم خصوصی",
                desc: "کاهش دید از بیرون به داخل خودرو و حفظ امنیت وسایل داخل ماشین",
              },
              {
                icon: <Shield size={24} />,
                title: "ضمانت نامه",
                desc: "۱۸ ماه ضمانت کتبی روی کیفیت نصب و مواد مصرفی",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group rounded-3xl border border-zinc-800 bg-zinc-900/50 p-8 transition-all hover:border-amber-500/30 hover:bg-zinc-900"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 transition-colors group-hover:bg-amber-500 group-hover:text-black">
                  {item.icon}
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-7 text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
