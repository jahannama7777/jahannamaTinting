"use client";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, Save, Star } from "lucide-react";

export default function ContentTab() {
  const qc = useQueryClient();
  const [activeSection, setActiveSection] = useState("faqs");

  const content = useQuery({
    queryKey: ["content"],
    queryFn: () => fetch("/api/content").then((r) => r.json()),
  });

  const settings = useQuery({
    queryKey: ["settings"],
    queryFn: () => fetch("/api/settings").then((r) => r.json()),
  });

  if (content.isLoading)
    return (
      <div className="p-10 text-center animate-pulse text-slate-500">
        در حال بارگذاری...
      </div>
    );

  const { faqs = [], testimonials = [], gallery = [] } = content.data || {};

  return (
    <div className="space-y-6 text-neutral-600" dir="rtl">
      {/* Section Tabs */}
      <div className="flex gap-2 bg-white p-2 rounded-2xl border border-slate-200 w-fit">
        {[
          { key: "faqs", label: "سوالات متداول" },
          { key: "testimonials", label: "نظرات مشتریان" },
          { key: "gallery", label: "گالری" },
          { key: "beforeafter", label: "قبل و بعد" },
        ].map((s) => (
          <button
            key={s.key}
            onClick={() => setActiveSection(s.key)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
              activeSection === s.key
                ? "bg-orange-500 text-white"
                : "text-slate-500 hover:bg-slate-100"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {activeSection === "faqs" && <FaqsManager faqs={faqs} qc={qc} />}
      {activeSection === "testimonials" && (
        <TestimonialsManager testimonials={testimonials} qc={qc} />
      )}
      {activeSection === "gallery" && (
        <GalleryManager gallery={gallery} qc={qc} />
      )}
      {activeSection === "beforeafter" && (
        <BeforeAfterManager settings={settings.data} qc={qc} />
      )}
    </div>
  );
}

/* ---- FAQs ---- */
function FaqsManager({ faqs, qc }) {
  const [newQ, setNewQ] = useState("");
  const [newA, setNewA] = useState("");
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  const add = async () => {
    if (!newQ || !newA) return;
    await fetch("/api/content/faqs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: newQ, answer: newA }),
    });
    setNewQ("");
    setNewA("");
    qc.invalidateQueries(["content"]);
  };

  const save = async (id) => {
    await fetch(`/api/content/faqs/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editData),
    });
    setEditId(null);
    qc.invalidateQueries(["content"]);
  };

  const remove = async (id) => {
    if (!confirm("حذف شود؟")) return;
    await fetch(`/api/content/faqs/${id}`, { method: "DELETE" });
    qc.invalidateQueries(["content"]);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h3 className="font-black text-slate-800">افزودن سوال جدید</h3>
        <input
          value={newQ}
          onChange={(e) => setNewQ(e.target.value)}
          placeholder="سوال..."
          className="w-full bg-slate-50 rounded-xl px-4 py-3 text-sm border-none outline-none"
        />
        <textarea
          value={newA}
          onChange={(e) => setNewA(e.target.value)}
          placeholder="جواب..."
          rows={3}
          className="w-full bg-slate-50 rounded-xl px-4 py-3 text-sm border-none outline-none resize-none"
        />
        <button
          onClick={add}
          className="flex items-center gap-2 bg-orange-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-orange-600 transition"
        >
          <Plus size={16} /> افزودن
        </button>
      </div>

      <div className="space-y-3">
        {faqs.map((faq) => (
          <div
            key={faq.id}
            className="bg-white rounded-2xl border border-slate-200 p-5"
          >
            {editId === faq.id ? (
              <div className="space-y-3">
                <input
                  value={editData.question || ""}
                  onChange={(e) =>
                    setEditData((p) => ({ ...p, question: e.target.value }))
                  }
                  className="w-full bg-slate-50 rounded-xl px-4 py-2 text-sm outline-none"
                />
                <textarea
                  value={editData.answer || ""}
                  onChange={(e) =>
                    setEditData((p) => ({ ...p, answer: e.target.value }))
                  }
                  rows={3}
                  className="w-full bg-slate-50 rounded-xl px-4 py-2 text-sm outline-none resize-none"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => save(faq.id)}
                    className="flex items-center gap-1 bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold"
                  >
                    <Save size={14} /> ذخیره
                  </button>
                  <button
                    onClick={() => setEditId(null)}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-600"
                  >
                    انصراف
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <p className="font-bold text-slate-800 text-sm">
                    {faq.question}
                  </p>
                  <p className="text-slate-500 text-xs mt-1">{faq.answer}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => {
                      setEditId(faq.id);
                      setEditData({
                        question: faq.question,
                        answer: faq.answer,
                      });
                    }}
                    className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition text-xs font-bold px-3"
                  >
                    ویرایش
                  </button>
                  <button
                    onClick={() => remove(faq.id)}
                    className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- Testimonials ---- */
function TestimonialsManager({ testimonials, qc }) {
  const [newName, setNewName] = useState("");
  const [newText, setNewText] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  // تابع تایید نظر (تغییر isActive به true)
  const approve = async (id) => {
    await fetch(`/api/content/testimonials/${id}`, {
      method: "PATCH", // یا PUT بسته به API شما
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: true }),
    });
    qc.invalidateQueries(["content"]);
  };

  const add = async () => {
    if (!newName || !newText) return;
    await fetch("/api/content/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newName,
        text: newText,
        rating: newRating,
        isActive: true,
      }), // ادمین مستقیم فعال می‌سازد
    });
    setNewName("");
    setNewText("");
    setNewRating(5);
    qc.invalidateQueries(["content"]);
  };

  const save = async (id) => {
    await fetch(`/api/content/testimonials/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editData),
    });
    setEditId(null);
    qc.invalidateQueries(["content"]);
  };

  const remove = async (id) => {
    if (!confirm("حذف شود؟")) return;
    await fetch(`/api/content/testimonials/${id}`, { method: "DELETE" });
    qc.invalidateQueries(["content"]);
  };

  return (
    <div className="space-y-4">
      {/* فرم افزودن نظر توسط ادمین */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h3 className="font-black text-slate-800">
          افزودن نظر جدید (توسط مدیریت)
        </h3>
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="نام مشتری..."
          className="w-full bg-slate-50 rounded-xl px-4 py-3 text-sm outline-none"
        />
        <textarea
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder="متن نظر..."
          rows={3}
          className="w-full bg-slate-50 rounded-xl px-4 py-3 text-sm outline-none resize-none"
        />
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-slate-600">امتیاز:</span>
          {[1, 2, 3, 4, 5].map((s) => (
            <button key={s} onClick={() => setNewRating(s)}>
              <Star
                size={20}
                className={
                  s <= newRating
                    ? "text-amber-500 fill-amber-500"
                    : "text-slate-300"
                }
              />
            </button>
          ))}
        </div>
        <button
          onClick={add}
          className="flex items-center gap-2 bg-orange-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-orange-600 transition"
        >
          <Plus size={16} /> افزودن مستقیم
        </button>
      </div>

      {/* لیست نظرات موجود */}
      <div className="grid md:grid-cols-2 gap-4">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className={`bg-white rounded-2xl border p-5 ${!t.isActive ? "border-amber-400 bg-amber-50/30" : "border-slate-200"}`}
          >
            {!t.isActive && (
              <div className="bg-amber-500 text-white text-[10px] font-black px-2 py-1 rounded-md w-fit mb-3">
                در انتظار تایید
              </div>
            )}

            {editId === t.id ? (
              <div className="space-y-3">
                <input
                  value={editData.name || ""}
                  onChange={(e) =>
                    setEditData((p) => ({ ...p, name: e.target.value }))
                  }
                  className="w-full bg-slate-50 rounded-xl px-4 py-2 text-sm outline-none"
                />
                <textarea
                  value={editData.text || ""}
                  onChange={(e) =>
                    setEditData((p) => ({ ...p, text: e.target.value }))
                  }
                  rows={3}
                  className="w-full bg-slate-50 rounded-xl px-4 py-2 text-sm outline-none resize-none"
                />
                {/* سایر فیلدها... */}
                <div className="flex gap-2">
                  <button
                    onClick={() => save(t.id)}
                    className="flex items-center gap-1 bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold"
                  >
                    <Save size={14} /> ذخیره
                  </button>
                  <button
                    onClick={() => setEditId(null)}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-600"
                  >
                    انصراف
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex justify-between items-start gap-3">
                <div className="flex-1">
                  <div className="flex gap-0.5 mb-2">
                    {Array.from({ length: t.rating || 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className="text-amber-500 fill-amber-500"
                      />
                    ))}
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    {t.text}
                  </p>
                  <p className="font-black text-slate-900 text-sm mt-2">
                    {t.name}
                  </p>
                </div>

                <div className="flex flex-col gap-2 shrink-0">
                  {!t.isActive && (
                    <button
                      onClick={() => approve(t.id)}
                      className="p-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition text-xs font-bold px-3"
                    >
                      تایید انتشار
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setEditId(t.id);
                      setEditData({
                        name: t.name,
                        text: t.text,
                        rating: t.rating,
                        isActive: t.isActive, // این خط اضافه شد تا وضعیت تایید نظر حفظ شود
                      });
                    }}
                    className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition text-xs font-bold px-3 text-center"
                  >
                    ویرایش
                  </button>
                  <button
                    onClick={() => remove(t.id)}
                    className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition flex justify-center"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- Gallery Manager با قابلیت آپلود فایل ---- */
function GalleryManager({ gallery, qc }) {
  const [uploading, setUploading] = useState(false);
  const [newType, setNewType] = useState("image");

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      // ۱. آپلود فایل به سرور
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (data.url) {
        // ۲. ذخیره آدرس فایل در دیتابیس گالری
        await fetch("/api/content/gallery", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: data.url, type: file.type.includes("video") ? "video" : "image" }),
        });
        
        qc.invalidateQueries(["content"]);
      }
    } catch (error) {
      console.error("Upload failed:", error);
      alert("خطا در آپلود فایل");
    } finally {
      setUploading(false);
    }
  };

  const remove = async (id) => {
    if (!confirm("حذف شود؟")) return;
    await fetch(`/api/content/gallery/${id}`, { method: "DELETE" });
    qc.invalidateQueries(["content"]);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-slate-200 p-8 space-y-6">
        <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-3xl p-10 bg-slate-50 hover:bg-slate-100 transition-all group cursor-pointer relative">
          <input 
            type="file" 
            onChange={handleFileUpload}
            accept="image/*,video/*"
            className="absolute inset-0 opacity-0 cursor-pointer"
            disabled={uploading}
          />
          
          <div className="bg-orange-100 text-orange-600 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
            {uploading ? (
              <div className="w-8 h-8 border-4 border-orange-600 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <Plus size={32} />
            )}
          </div>
          
          <div className="text-center">
            <p className="font-bold text-slate-800">
              {uploading ? "در حال آپلود..." : "انتخاب عکس یا ویدیو از لپ‌تاپ"}
            </p>
            <p className="text-xs text-slate-500 mt-1">فرمت‌های مجاز: JPG, PNG, MP4</p>
          </div>
        </div>
      </div>

      {/* نمایش لیست فایل‌های موجود */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {gallery.map((item) => (
          <div
            key={item.id}
            className="relative group rounded-2xl overflow-hidden bg-slate-100 aspect-square shadow-sm border border-slate-100"
          >
            {item.type === "video" ? (
              <video src={item.url} className="w-full h-full object-cover" />
            ) : (
              <img
                src={item.url}
                className="w-full h-full object-cover"
                alt=""
              />
            )}
            
            {/* Overlay حذف */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button
                onClick={() => remove(item.id)}
                className="w-10 h-10 bg-red-500 text-white rounded-xl flex items-center justify-center hover:bg-red-600 transform translate-y-4 group-hover:translate-y-0 transition-all"
              >
                <Trash2 size={20} />
              </button>
            </div>
            
            {/* نشانگر نوع فایل */}
            <div className="absolute bottom-2 right-2 bg-white/80 backdrop-blur text-[10px] px-2 py-0.5 rounded-md font-bold text-slate-600">
              {item.type === "video" ? "ویدیو" : "تصویر"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- Before/After ---- */
function BeforeAfterManager({ settings, qc }) {
  const [before, setBefore] = useState(settings?.beforeImage || "");
  const [after, setAfter] = useState(settings?.afterImage || "");

  const save = async () => {
    await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...settings,
        beforeImage: before,
        afterImage: after,
      }),
    });
    qc.invalidateQueries(["settings"]);
    alert("ذخیره شد ✓");
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 max-w-xl">
      <h3 className="font-black text-slate-800">تصاویر قبل و بعد</h3>
      <div>
        <label className="text-sm font-bold text-slate-600 block mb-2">
          تصویر قبل (URL)
        </label>
        <input
          value={before}
          onChange={(e) => setBefore(e.target.value)}
          className="w-full bg-slate-50 rounded-xl px-4 py-3 text-sm outline-none"
          dir="ltr"
          placeholder="/before.jpg"
        />
        {before && (
          <img
            src={before}
            className="mt-2 h-32 rounded-xl object-cover w-full"
            alt="before"
          />
        )}
      </div>
      <div>
        <label className="text-sm font-bold text-slate-600 block mb-2">
          تصویر بعد (URL)
        </label>
        <input
          value={after}
          onChange={(e) => setAfter(e.target.value)}
          className="w-full bg-slate-50 rounded-xl px-4 py-3 text-sm outline-none"
          dir="ltr"
          placeholder="/after.jpg"
        />
        {after && (
          <img
            src={after}
            className="mt-2 h-32 rounded-xl object-cover w-full"
            alt="after"
          />
        )}
      </div>
      <button
        onClick={save}
        className="flex items-center gap-2 bg-orange-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold"
      >
        <Save size={16} /> ذخیره
      </button>
    </div>
  );
}
