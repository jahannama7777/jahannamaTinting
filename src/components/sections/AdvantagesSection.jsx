import { Shield, Sun, EyeOff, AlertTriangle } from "lucide-react";

export default function AdvantagesSection() {

  return (

    <section id="advantages" className="py-32 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl md:text-5xl font-black text-center">
          مزایا و معایب شیشه دودی
        </h2>

        <p className="text-center text-zinc-500 mt-6 max-w-2xl mx-auto">
          قبل از نصب شیشه دودی بهتر است با مزایا و محدودیت‌های آن آشنا شوید.
        </p>

        <div className="grid md:grid-cols-2 gap-12 mt-20">

          {/* مزایا */}

          <div className="group relative rounded-[2.5rem] bg-linear-to-br from-amber-50 to-white border border-amber-200 p-12 transition hover:-translate-y-2">

            <div className="absolute inset-0 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition bg-linear-to-br from-amber-200/20 to-transparent"/>

            <h3 className="text-2xl font-black text-amber-600 mb-10">
              مزایا
            </h3>

            <ul className="space-y-7 text-zinc-700">

              <li className="flex gap-4 items-start">
                <Sun className="text-amber-500 w-6 h-6"/>
                کاهش گرمای داخل خودرو
              </li>

              <li className="flex gap-4 items-start">
                <Shield className="text-amber-500 w-6 h-6"/>
                محافظت در برابر اشعه UV
              </li>

              <li className="flex gap-4 items-start">
                <EyeOff className="text-amber-500 w-6 h-6"/>
                افزایش حریم خصوصی
              </li>

            </ul>

          </div>

          {/* معایب */}

          <div id="disadvantages" className="group relative rounded-[2.5rem] bg-zinc-950 text-white p-12 transition hover:-translate-y-2 border border-white/10">

            <div className="absolute inset-0 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition bg-linear-to-br from-red-500/20 to-transparent"/>

            <h3 className="text-2xl font-black text-red-400 mb-10">
              معایب
            </h3>

            <ul className="space-y-7 text-zinc-300">

              <li className="flex gap-4 items-start">
                <AlertTriangle className="text-red-400 w-6 h-6"/>
                دید کمتر در شب در درصدهای بالا
              </li>

              <li className="flex gap-4 items-start">
                <AlertTriangle className="text-red-400 w-6 h-6"/>
                احتمال جریمه در صورت تیرگی غیرمجاز
              </li>

              <li className="flex gap-4 items-start">
                <AlertTriangle className="text-red-400 w-6 h-6"/>
                نصب غیرحرفه‌ای باعث ایجاد حباب می‌شود
              </li>

            </ul>

          </div>

        </div>

      </div>

    </section>

  );

}
