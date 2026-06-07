"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FaqSection({ faqs = [] }) {
  const items = faqs.length ? faqs : [
    { id: 0, question: "آیا شیشه دودی باعث جریمه می‌شود؟", answer: "اگر درصد تیرگی بیش از حد مجاز باشد ممکن است جریمه شوید." },
    { id: 1, question: "چقدر زمان می‌برد؟", answer: "معمولاً بین ۱ تا ۲ ساعت زمان می‌برد." },
    { id: 2, question: "فیلم دودی تغییر رنگ می‌دهد؟", answer: "در فیلم‌های با کیفیت مثل Llumar این اتفاق نمی‌افتد." },
  ];

  return (
    <section id="faq" className="py-32 bg-zinc-50">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-black text-neutral-700 text-center">سوالات متداول</h2>
        <div className="mt-16 space-y-6">
          {items.map((faq) => <FaqItem key={faq.id} q={faq.question} a={faq.answer} />)}
        </div>
      </div>
    </section>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl bg-white border border-zinc-200 overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full text-neutral-600 flex justify-between items-center px-6 py-6 font-black hover:bg-zinc-50 transition">
        {q}
        <ChevronDown className={`transition duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="px-6 pb-6 text-zinc-600 text-sm">{a}</div>
        </div>
      </div>
    </div>
  );
}