"use client";
import { Star, Quote } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// حتما این استایل‌ها را به این شکل وارد کنید
import "swiper/css";
import "swiper/css/pagination";

export default function TestimonialsSection({ testimonials = [] }) {
  const items = testimonials.length > 0 ? testimonials : [
    { id: 1, name: "محمد رضایی", text: "کار بسیار تمیز و حرفه‌ای انجام شد.!!", rating: 5 },
    { id: 2, name: "علی کریمی", text: "داخل ماشین خیلی خنک‌تر شده.", rating: 5 },
    { id: 3, name: "حسین صادقی", text: "بهترین تجربه‌ای بود که از نصب شیشه دودی داشتم.", rating: 5 },
    { id: 4, name: "امیر مرادی", text: "بسیار وقت‌شناس و با دقت بودند.", rating: 5 },
  ];

  return (
    <section id="reviews" className="py-24 bg-zinc-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-black text-center text-amber-500 mb-16">
          نظرات مشتریان
        </h2>

        {/* اضافه کردن dir="ltr" برای جلوگیری از پریدن اسلایدر در زبان فارسی */}
        <div className="w-full" dir="ltr">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            centeredSlides={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              640: { slidesPerView: 2, centeredSlides: false },
              1024: { slidesPerView: 3, centeredSlides: false },
            }}
            className="pb-14!"
          >
            {items.map((t) => (
              <SwiperSlide key={t.id}>
                {/* بخش محتوا را دوباره dir="rtl" می‌کنیم تا متن فارسی درست باشد */}
                <div dir="rtl" className="h-full rounded-3xl border border-white/10 bg-white/5 p-8 transition-all hover:border-amber-500/50 flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex gap-1 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill={i < (t.rating || 5) ? "currentColor" : "none"} />
                      ))}
                    </div>
                    <Quote className="text-white/10" size={32} />
                  </div>

                  <p className="text-zinc-300 leading-relaxed text-lg grow mb-6 min-h-20">
                    {t.text}
                  </p>

                  <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                    <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-zinc-950 font-bold">
                      {t.name?.charAt(0) || "U"}
                    </div>
                    <div className="font-bold text-amber-500">{t.name}</div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .swiper-pagination-bullet { background: #52525b !important; opacity: 1 !important; }
        .swiper-pagination-bullet-active { background: #f59e0b !important; width: 20px !important; border-radius: 5px !important; }
        .swiper { overflow: visible !important; } /* برای اینکه افکت کارت‌ها قطع نشود */
      `}</style>
    </section>
  );
}
