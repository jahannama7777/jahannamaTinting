"use client";

import { useRef } from "react";

function GiftIcon() {
  return (
    <svg className="w-10 h-10 text-orange-500" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7" />
      <path d="M2 7h20v5H2z" />
      <path d="M12 22V7" />
      <path d="M12 7s-2-4-5-4a2 2 0 0 0 0 4h5z" />
      <path d="M12 7s2-4 5-4a2 2 0 0 1 0 4h-5z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg className="w-10 h-10 text-orange-500" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M12 3l7 4v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V7l7-4z" />
    </svg>
  );
}

export default function PromoBanner() {
  const cardRef = useRef(null);

  const handleMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = -(y - rect.height / 2) / 18;
    const rotateY = (x - rect.width / 2) / 18;

    cardRef.current.style.transform =
      `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const reset = () => {
    cardRef.current.style.transform = "rotateX(0) rotateY(0)";
  };

  return (
    <section className="relative py-28 bg-linear-to-b from-white via-orange-50 to-white overflow-hidden">

      {/* floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-72 h-72 bg-orange-300 opacity-30 blur-[140px] top-10 left-10"></div>
        <div className="absolute w-72 h-72 bg-amber-300 opacity-30 blur-[140px] bottom-10 right-10"></div>
      </div>

      <div
        className="flex justify-center perspective-[1400px]"
        onMouseMove={handleMove}
        onMouseLeave={reset}
      >

        <div
          ref={cardRef}
          className="transition-transform duration-200"
        >

          <div className="relative max-w-6xl bg-white rounded-[40px] shadow-[0_40px_120px_rgba(0,0,0,0.15)] border border-orange-100 p-16">

            {/* glow ring */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-125 h-75 bg-orange-300 blur-[160px] opacity-40"></div>

            <div className="grid md:grid-cols-2 gap-14 items-center">

              {/* text area */}
              <div className="space-y-8">

                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-snug">
                  رزرو آنلاین با
                  <span className="text-orange-500"> مزایای ویژه</span>
                </h2>

                <p className="text-gray-500 text-lg">
                  ثبت سفارش مستقیم از سایت با تخفیف و ضمانت ویژه خدمات
                </p>

                <div className="space-y-5">

                  <div className="flex items-center gap-4 bg-orange-50 p-4 rounded-xl">
                    <GiftIcon />
                    <span className="font-semibold text-gray-800">
                      ۱۰٪ تخفیف ویژه رزرو آنلاین
                    </span>
                  </div>

                  <div className="flex items-center gap-4 bg-orange-50 p-4 rounded-xl">
                    <ShieldIcon />
                    <span className="font-semibold text-gray-800">
                      ضمانت معتبر ۲ ساله
                    </span>
                  </div>

                </div>

                <a
                  href="#calculator"
                  className="inline-block mt-6 bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-xl text-lg font-bold shadow-lg hover:scale-105 transition"
                >
                  رزرو آنلاین
                </a>

              </div>

              {/* floating shapes */}
              <div className="relative flex justify-center items-center">

                <div className="absolute w-64 h-64 rounded-full bg-linear-to-br from-orange-400 to-amber-300 blur-[30px] opacity-70 animate-pulse"></div>

                <div className="relative w-48 h-48 rounded-3xl bg-white shadow-2xl flex items-center justify-center">
                  <GiftIcon />
                </div>

                <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-white shadow-xl flex items-center justify-center">
                  <ShieldIcon />
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>

    </section>
  );
}
