"use client";
import { useEffect, useState, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function SettingsTab({ initialSettings, isLoading }) {
  const qc = useQueryClient();
  const fileRef = useRef(null);
  const [isDirty, setIsDirty] = useState(false);
  const [preview, setPreview] = useState(null);
  const [form, setForm] = useState({
    heroTitle: "", heroSubtitle: "", heroImage: "",
    footerTitle: "", footerDescription: "", phone: "",
    address: "", email: "", instagram: "", telegram: ""
  });

  useEffect(() => {
    if (initialSettings) {
      setForm(initialSettings);
      setPreview(initialSettings.heroImage);
    }
  }, [initialSettings]);

  const mutation = useMutation({
    mutationFn: async (payload) => {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("خطا در ذخیره");
      return res.json();
    },
    onSuccess: () => {
      qc.invalidateQueries(["settings"]);
      setIsDirty(false);
      alert("تغییرات با موفقیت اعمال شد ✨");
    }
  });

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setIsDirty(true);
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      handleChange("heroImage", reader.result);
    };
    reader.readAsDataURL(file);
  };

  if (isLoading) return <div className="p-10 text-center animate-pulse">در حال بارگذاری تنظیمات...</div>;

  return (
    <div className="max-w-5xl mx-auto pb-20 space-y-8" dir="rtl">
      {/* HEADER BAR */}
      <div className="flex items-center justify-between bg-white p-6 rounded-4xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-xl font-black text-slate-800">تنظیمات کل سایت</h2>
          <p className="text-xs text-slate-400">مدیریت بخش هیرو، فوتر و اطلاعات تماس</p>
        </div>
        <button 
          onClick={() => mutation.mutate(form)}
          disabled={!isDirty || mutation.isPending}
          className="bg-orange-500 text-white px-10 py-3 rounded-2xl font-bold shadow-lg shadow-orange-100 hover:scale-105 transition disabled:opacity-30"
        >
          {mutation.isPending ? "در حال ذخیره..." : "ذخیره نهایی"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* HERO SETTINGS */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
          <h3 className="font-black text-orange-500 border-b pb-4">تنظیمات بخش هیرو</h3>
          <div>
            <label className="block text-sm font-bold mb-2 text-slate-600">عنوان اصلی</label>
            <input type="text" value={form.heroTitle} onChange={e => handleChange("heroTitle", e.target.value)} className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 ring-orange-500/20" />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2 text-slate-600">توضیحات هیرو</label>
            <textarea rows={3} value={form.heroSubtitle} onChange={e => handleChange("heroSubtitle", e.target.value)} className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 ring-orange-500/20" />
          </div>
          <div className="relative h-48 rounded-4xl overflow-hidden border-2 border-dashed border-slate-200 group cursor-pointer" onClick={() => fileRef.current.click()}>
            {preview ? <img src={preview} className="w-full h-full object-cover" /> : <div className="flex h-full items-center justify-center text-slate-400 text-sm">انتخاب عکس هیرو</div>}
            <input type="file" ref={fileRef} className="hidden" onChange={handleImage} />
          </div>
        </div>

        {/* FOOTER & CONTACT SETTINGS */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
          <h3 className="font-black text-blue-500 border-b pb-4">تنظیمات فوتر و تماس</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold mb-2 text-slate-600">عنوان فوتر</label>
              <input type="text" value={form.footerTitle} onChange={e => handleChange("footerTitle", e.target.value)} className="w-full bg-slate-50 border-none rounded-xl p-3" />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2 text-slate-600">تلفن تماس</label>
              <input type="text" value={form.phone} onChange={e => handleChange("phone", e.target.value)} className="w-full bg-slate-50 border-none rounded-xl p-3" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold mb-2 text-slate-600">توضیحات کوتاه فوتر</label>
            <textarea rows={2} value={form.footerDescription} onChange={e => handleChange("footerDescription", e.target.value)} className="w-full bg-slate-50 border-none rounded-xl p-3" />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2 text-slate-600">آدرس</label>
            <input type="text" value={form.address} onChange={e => handleChange("address", e.target.value)} className="w-full bg-slate-50 border-none rounded-xl p-3" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold mb-2 text-slate-600">اینستاگرام (لینک)</label>
              <input type="text" value={form.instagram} onChange={e => handleChange("instagram", e.target.value)} className="w-full bg-slate-50 border-none rounded-xl p-3 text-xs" dir="ltr" />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2 text-slate-600">تلگرام (لینک)</label>
              <input type="text" value={form.telegram} onChange={e => handleChange("telegram", e.target.value)} className="w-full bg-slate-50 border-none rounded-xl p-3 text-xs" dir="ltr" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
