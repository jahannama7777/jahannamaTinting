"use client";

import { ShieldCheck, Sparkles, Scissors, Wrench } from "lucide-react";

export default function ProcessSection() {
  const steps = [
    {
      icon: ShieldCheck,
      title: "بررسی تخصصی",
      text: "وضعیت شیشه و فریم قبل از نصب توسط کارشناس بررسی می‌شود."
    },
    {
      icon: Sparkles,
      title: "تمیزکاری حرفه‌ای",
      text: "شیشه‌ها با محلول نانو مخصوص کاملاً پاکسازی و چربی‌زدایی می‌شوند."
    },
    {
      icon: Scissors,
      title: "برش دقیق فیلم",
      text: "فیلم دودی با دقت میلی‌متری بر اساس ابعاد دقیق شیشه برش داده می‌شود."
    },
    {
      icon: Wrench,
      title: "نصب نهایی",
      text: "فیلم با ابزار تخصصی نصب و برای ماندگاری بالا کاملاً فیکس می‌شود."
    }
  ];

  return (
    <section id="process" className="bg-white py-32 text-zinc-900 relative overflow-hidden">
      {/* دکوراسیون پس‌زمینه ملایم */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(#f1f1f1_1px,transparent_1px)] bg-size-[20px_20px] mask-[radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="text-amber-600 font-bold text-sm tracking-widest uppercase mb-4 block">Our Workflow</span>
          <h2 className="text-4xl md:text-5xl font-black text-zinc-900">
            مراحل اجرای <span className="text-amber-600">شیشه دودی</span>
          </h2>
          <div className="h-1.5 w-20 bg-amber-500 mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon;

            return (
              <div
                key={i}
                className="group relative rounded-4xl border border-zinc-100 bg-white p-10 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)]"
              >
                {/* افکت شماره مرحله پشت کارت */}
                <span className="absolute top-6 left-8 text-6xl font-black text-zinc-50 transition-colors group-hover:text-amber-50 select-none">
                  0{i + 1}
                </span>

                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center mb-8 transition-colors group-hover:bg-amber-500">
                    <Icon className="w-8 h-8 text-amber-600 transition-colors group-hover:text-white" />
                  </div>

                  <h3 className="font-black text-xl text-zinc-800 group-hover:text-amber-600 transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-sm text-zinc-500 mt-4 leading-relaxed font-medium">
                    {step.text}
                  </p>
                </div>

                {/* لاین دکوراتیو پایین کارت */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-amber-500 transition-all duration-500 group-hover:w-1/2 rounded-t-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
