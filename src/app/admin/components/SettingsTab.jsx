"use client";
import { useEffect, useState, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LayoutDashboard, Info, PhoneCall, Globe, Save, UploadCloud } from "lucide-react";

export default function SettingsTab({ initialSettings, isLoading }) {
  const qc = useQueryClient();
  const fileRef = useRef(null);
  const [activeTab, setActiveTab] = useState("general"); // general | about | contact
  const [isDirty, setIsDirty] = useState(false);
  const [preview, setPreview] = useState(null);
  
// در تابع useState فیلدها را اینگونه اصلاح کنید:
const [form, setForm] = useState({
  heroTitle: "", heroSubtitle: "", heroImage: "",
  footerTitle: "", footerDescription: "", phone: "",
  address: "", email: "", instagram: "", telegram: "",
  // مطابق تصویر دیتابیس شما:
  AboutHeroTitle: "", 
  AboutHeroDescription: "", 
  AboutStoryTitle: "", 
  AboutStoryDescription: "",
  ContactPhone: "", 
  ContactAddress: "", 
  ContactWhatsapp: "", 
  ContactEmail: ""
});


  useEffect(() => {
    if (initialSettings) {
      setForm({ ...form, ...initialSettings });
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
      if (!res.ok) throw new Error("خطا در ذخیره سازی");
      return res.json();
    },
    onSuccess: () => {
      qc.invalidateQueries(["settings"]);
      setIsDirty(false);
      alert("تمامی تغییرات با موفقیت ذخیره شد ✨");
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
    <div className="max-w-6xl mx-auto pb-20" dir="rtl">
      
      {/* HEADER BAR */}
      <div className="flex flex-col md:flex-row items-center justify-between bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 mb-8 gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-orange-100 p-3 rounded-2xl">
            <Globe className="text-orange-600 w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-800">مدیریت محتوای سایت</h2>
            <p className="text-xs text-slate-400">تغییر متون صفحات اصلی، درباره ما و تماس</p>
          </div>
        </div>
        
        <button 
          onClick={() => mutation.mutate(form)}
          disabled={!isDirty || mutation.isPending}
          className="flex items-center gap-2 bg-orange-500 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-orange-100 hover:scale-105 transition disabled:opacity-30 disabled:hover:scale-100"
        >
          <Save className="w-5 h-5" />
          {mutation.isPending ? "در حال ثبت..." : "ذخیره نهایی تغییرات"}
        </button>
      </div>

      {/* TABS NAVIGATION */}
      <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl mb-8 w-fit">
        <TabButton active={activeTab === "general"} onClick={() => setActiveTab("general")} icon={<LayoutDashboard size={18}/>} label="تنظیمات اصلی" />
        <TabButton active={activeTab === "about"} onClick={() => setActiveTab("about")} icon={<Info size={18}/>} label="صفحه درباره ما" />
        <TabButton active={activeTab === "contact"} onClick={() => setActiveTab("contact")} icon={<PhoneCall size={18}/>} label="صفحه تماس با ما" />
      </div>

      <div className="grid grid-cols-1 gap-8 text-neutral-600">
        
        {/* --- TAB: GENERAL --- */}
        {activeTab === "general" && (
          <div className="grid lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
              <h3 className="font-black text-orange-500 border-b pb-4 flex items-center gap-2">بخش هیرو (صفحه اصلی)</h3>
              <Field label="عنوان اصلی هیرو" value={form.heroTitle} onChange={v => handleChange("heroTitle", v)} />
              <Field label="زیرعنوان هیرو" value={form.heroSubtitle} textarea onChange={v => handleChange("heroSubtitle", v)} />
              <div className="relative h-48 rounded-3xl overflow-hidden border-2 border-dashed border-slate-200 group cursor-pointer" onClick={() => fileRef.current.click()}>
                {preview ? <img src={preview} className="w-full h-full object-cover" /> : <div className="flex flex-col h-full items-center justify-center text-slate-400 text-sm gap-2"><UploadCloud /> انتخاب عکس جدید</div>}
                <input type="file" ref={fileRef} className="hidden" onChange={handleImage} />
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
              <h3 className="font-black text-blue-500 border-b pb-4">اطلاعات فوتر</h3>
              <div className="grid grid-cols-2 gap-4">
                <Field label="عنوان فوتر" value={form.footerTitle} onChange={v => handleChange("footerTitle", v)} />
                <Field label="تلفن تماس" value={form.phone} onChange={v => handleChange("phone", v)} />
                     <Field 
        label="ایمیل پشتیبانی" 
        value={form.email} 
        ltr // برای راست به چپ بودن ایمیل
        onChange={v => handleChange("email", v)} 
      />
              </div>
              <Field label="توضیحات فوتر" value={form.footerDescription} textarea rows={2} onChange={v => handleChange("footerDescription", v)} />
              <Field label="آدرس حضوری" value={form.address} onChange={v => handleChange("address", v)} />
              <div className="grid grid-cols-2 gap-4">
                <Field label="اینستاگرام" value={form.instagram} ltr onChange={v => handleChange("instagram", v)} />
                <Field label="تلگرام" value={form.telegram} ltr onChange={v => handleChange("telegram", v)} />
              </div>
            </div>
          </div>
        )}

        {/* --- TAB: ABOUT --- */}
        {activeTab === "about" && (
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="font-black text-orange-500 border-b pb-4">محتوای صفحه درباره ما</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h4 className="font-bold text-slate-400">بخش معرفی (Hero)</h4>
                <Field label="عنوان اصلی صفحه" value={form.aboutHeroTitle} onChange={v => handleChange("aboutHeroTitle", v)} />
                <Field label="متن زیرعنوان" value={form.aboutHeroSubtitle} textarea rows={4} onChange={v => handleChange("aboutHeroSubtitle", v)} />
              </div>
              <div className="space-y-6">
                <h4 className="font-bold text-slate-400">بخش داستان ما (Story)</h4>
                <Field label="عنوان بخش داستان" value={form.aboutStoryTitle} onChange={v => handleChange("aboutStoryTitle", v)} />
                <Field label="متن کامل داستان" value={form.aboutStoryDescription} textarea rows={4} onChange={v => handleChange("aboutStoryDescription", v)} />
              </div>
            </div>
          </div>
        )}

        {/* --- TAB: CONTACT --- */}
        {activeTab === "contact" && (
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="font-black text-orange-500 border-b pb-4">محتوای صفحه تماس با ما</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <Field label="عنوان اصلی صفحه تماس" value={form.contactTitle} onChange={v => handleChange("contactTitle", v)} />
              <Field label="توضیحات صفحه تماس" value={form.contactSubtitle} onChange={v => handleChange("contactSubtitle", v)} />
              <Field label="ایمیل رسمی" value={form.email} ltr onChange={v => handleChange("email", v)} />
              <Field label="شماره واتساپ (جهت پیام مستقیم)" value={form.whatsappNumber} ltr onChange={v => handleChange("whatsappNumber", v)} />
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

// کلاژ کمکی برای ورودی‌ها
function Field({ label, value, onChange, textarea, rows = 3, ltr = false }) {
  return (
    <div>
      <label className="block text-sm font-bold mb-2 text-slate-600">{label}</label>
      {textarea ? (
        <textarea 
          rows={rows} 
          value={value || ""} 
          onChange={e => onChange(e.target.value)} 
          className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 ring-orange-500/20 outline-none transition"
        />
      ) : (
        <input 
          type="text" 
          value={value || ""} 
          dir={ltr ? "ltr" : "rtl"}
          onChange={e => onChange(e.target.value)} 
          className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 ring-orange-500/20 outline-none transition"
        />
      )}
    </div>
  );
}

// دکمه‌های تب
function TabButton({ active, onClick, icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
        active ? "bg-white text-orange-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
