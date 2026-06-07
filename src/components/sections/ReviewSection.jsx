"use client";
import React, { useState } from "react";
import { Star } from "lucide-react";

export default function ReviewSection() {
  const [formData, setFormData] = useState({ name: "", rating: 5, text: "" });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setMsg("نظر شما ثبت شد و پس از تایید مدیریت نمایش داده می‌شود.");
        setFormData({ name: "", rating: 5, text: "" });
      } else {
        setMsg("خطایی رخ داد، دوباره تلاش کنید.");
      }
    } catch (err) {
      setMsg("خطا در برقراری ارتباط با سرور");
    }
    setLoading(false);
  };

  return (
    <section className="bg-zinc-950 py-24 px-6 border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-white mb-4">ثبت تجربه و امتیاز</h2>
          <p className="text-zinc-500 font-medium">تجربه خود از خدمات ما را با دیگران به اشتراک بگذارید</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] shadow-2xl space-y-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* نام */}
            <div className="space-y-2">
              <label className="text-xs font-black text-zinc-400 mr-2 uppercase tracking-widest">نام شما</label>
              <input
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl p-4 text-white focus:border-amber-500 outline-none transition-all"
                placeholder="مثلا: محمد رضایی"
              />
            </div>

            {/* امتیاز ستاره‌ای */}
            <div className="space-y-2">
              <label className="text-xs font-black text-zinc-400 mr-2 uppercase tracking-widest text-center block">امتیاز دهی</label>
              <div className="flex gap-2 bg-zinc-900/50 border border-white/10 rounded-2xl p-3 justify-center">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setFormData({ ...formData, rating: num })}
                    className="transition-all hover:scale-110 active:scale-95"
                  >
                    <Star
                      size={28}
                      fill={num <= formData.rating ? "#f59e0b" : "transparent"}
                      className={num <= formData.rating ? "text-amber-500" : "text-zinc-700"}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* متن نظر */}
          <div className="space-y-2">
            <label className="text-xs font-black text-zinc-400 mr-2 uppercase tracking-widest">متن پیام</label>
            <textarea
              required
              rows={4}
              value={formData.text}
              onChange={(e) => setFormData({ ...formData, text: e.target.value })}
              className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl p-4 text-white focus:border-amber-500 outline-none resize-none transition-all"
              placeholder="دیدگاه خود را اینجا بنویسید..."
            />
          </div>

          {/* دکمه ارسال */}
          <button
            disabled={loading}
            className="w-full bg-amber-500 hover:bg-amber-600 text-black font-black py-5 rounded-2xl shadow-lg shadow-amber-500/10 transition-all disabled:opacity-50"
          >
            {loading ? "در حال ثبت اطلاعات..." : "ثبت و ارسال نظر"}
          </button>

          {msg && (
            <div className={`p-4 rounded-xl text-center text-sm font-bold ${msg.includes("موفقیت") ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"}`}>
              {msg}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
