"use client";

import { motion, useScroll, useTransform, useMotionValue } from "framer-motion";
import { useRef } from "react";

export default function TeslaScrollSection() {

  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"]
  });

  const dragX = useMotionValue(50);

  const divider = useTransform(scrollYProgress, [0, 1], [0, 100]);

  const dividerMix = useTransform(
    [divider, dragX],
    ([scrollVal, dragVal]) => (scrollVal + dragVal) / 2
  );

  const dividerWidth = useTransform(dividerMix, v => `${v}%`);
  const dividerRight = useTransform(dividerMix, v => `${v}%`);

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const sunMove = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const sunOpacity = useTransform(scrollYProgress, [0, 1], [0.9, 0.3]);

  const textOpacity = useTransform(scrollYProgress, [0.2, 0.45], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.2, 0.45], [60, 0]);

  return (

    <section id="showcase" ref={ref} className="relative h-[220vh] bg-black">

      <div className="sticky top-0 h-screen overflow-hidden flex items-center">

        {/* تصویر اصلی */}
        <motion.img
          src="/pic/office-window.png"
          style={{ scale }}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* نور خورشید */}
        <motion.div
          style={{ opacity: sunOpacity, y: sunMove }}
          className="absolute inset-0 pointer-events-none"
        >

          <div className="
          absolute left-0 top-0 h-full w-[65%]
          bg-linear-to-r
          from-orange-500/70
          via-orange-400/40
          to-transparent
          mix-blend-screen
          " />

          <div className="
          absolute left-[8%] top-[-20%]
          w-225 h-225
          bg-[radial-gradient(circle,rgba(255,120,0,0.55)_0%,rgba(255,120,0,0.25)_40%,transparent_70%)]
          blur-3xl
          " />

          <div className="
          absolute left-[35%] top-[25%]
          w-40 h-40
          bg-orange-300/40
          rounded-full
          blur-2xl
          " />

        </motion.div>

        {/* موج گرما */}
        <motion.div
          style={{ opacity: sunOpacity }}
          className="absolute inset-0 backdrop-blur-[1.5px]"
        />

        {/* سمت دودی */}
        <motion.div
          style={{ width: dividerWidth }}
          className="absolute right-0 top-0 h-full overflow-hidden"
        >

          <img
            src="/pic/office-window.png"
            className="w-full h-full object-cover brightness-[0.65] contrast-110 saturate-90"
          />

          <div className="absolute inset-0 bg-black/25"/>

        </motion.div>

        {/* خط جداکننده draggable */}
        <motion.div
          drag="x"
          dragConstraints={{ left: -400, right: 400 }}
          onDrag={(e, info) => {
            const percent = 50 + info.offset.x / 10;
            dragX.set(Math.max(0, Math.min(100, percent)));
          }}
          style={{ right: dividerRight }}
          className="
          absolute top-0 h-full w-1
          bg-white
          shadow-[0_0_30px_rgba(255,255,255,0.8)]
          cursor-ew-resize
          z-20
          "
        />

        {/* پنل متن */}
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="relative z-10 ml-auto mr-24 max-w-xl"
        >

          <div className="
          backdrop-blur-2xl
          bg-black/45
          border border-white/20
          shadow-[0_30px_90px_rgba(0,0,0,0.7)]
          rounded-3xl
          p-12
          text-right
          ">

            <h2 className="text-4xl text-center font-extrabold text-white leading-tight">

              کنترل نور خورشید  

              <span className="block text-orange-400 mt-2">
                    بدون کاهش شفافیت
              </span>

            </h2>

            <p className="mt-6 text-center text-lg leading-relaxed text-gray-200">

              در پنجره‌های معمولی، تابش شدید خورشید می‌تواند
              باعث خیرگی، افزایش دما و کاهش آسایش فضای داخلی شود.

              <span className="block mt-4 text-center text-gray-300">
                فیلم‌های دودی حرفه‌ای جهان‌نما
                شدت نور و گرمای خورشید را کاهش می‌دهند،
                در حالی که دید طبیعی و شفاف از داخل
                همچنان حفظ می‌شود.
              </span>

            </p>

          </div>

        </motion.div>

      </div>

    </section>
  );
}
