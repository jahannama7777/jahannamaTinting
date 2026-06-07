"use client";

import Image from "next/image";

export default function HeroSection({ settings }) {
  return (
    <section id="hero" className="relative h-[85vh] bg-black overflow-hidden">

      <Image
        src={settings?.heroImage || "/pic/hero-car-new.png"}
        alt="Hero"
        fill
        priority
        className="object-cover -scale-x-100 opacity-80"
      />

      <div className="absolute inset-0 bg-linear-to-l from-black/80 via-black/30 to-transparent" />

      <div className="absolute inset-0 flex items-center justify-start max-w-7xl mx-auto px-6">
        <div className="text-right text-white max-w-xl" >

          <h1 className="text-5xl font-black leading-tight">
            {settings?.heroTitle || "وضوح و تاریکی در اوج اصالت"}
          </h1>

          <p className="mt-6 text-zinc-300">
            {settings?.heroSubtitle || "بهترین فیلم‌های محافظتی و دودی شیشه"}
          </p>

          <a
            href="#calculator"
            className="inline-block mt-8 bg-amber-500 text-black px-8 py-4 rounded-full font-black hover:scale-105 transition"
          >
            شروع محاسبه
          </a>

        </div>
      </div>

    </section>
  );
}
