"use client";

import React, { useEffect, useMemo, useState } from "react";
import { X, Copy, CheckCircle2, Calendar, Clock, CreditCard } from "lucide-react";
import { useRouter } from "next/navigation";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

function normalizeName(s) {
  return String(s ?? "").trim().replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\s+/g, " ");
}

export default function BookingModal({ 
  isOpen, 
  onClose, 
  carModel, 
  brand, 
  layer,      // اضافه شد
  material,   // اضافه شد
  tintPercent, 
  windows, 
  totalPrice, // قیمت نهایی محاسبه شده را مستقیم می‌گیریم
  resetStore 
}) {
  const router = useRouter();

  const CARD_NUMBER = "5022-2910-4802-9522";
  const CARD_OWNER = "جابر بکرانی";

  const [trackingCode, setTrackingCode] = useState("");
  const [bookingDate, setBookingDate] = useState(null);
  const [bookingTime, setBookingTime] = useState("");
  const [reservedTimes, setReservedTimes] = useState([]);

  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errors, setErrors] = useState({ form: "" });

  const [items, setItems] = useState([]);

  const timeSlots = ["10:00", "12:00", "14:00", "16:00", "18:00", "20:00"];

  const formatCard = (num) => num.replace(/(\d{4})/g, "$1 ").trim();

  const copyCard = async () => {
    try {
      await navigator.clipboard.writeText(CARD_NUMBER);
      alert("شماره کارت کپی شد");
    } catch {}
  };

  // استخراج لیست شیشه‌ها برای نمایش متنی
  useEffect(() => {
    if (isOpen && windows) {
      const map = new Map();
      windows.forEach((item) => {
        const name = typeof item === "object" ? item.name : item;
        const qty = typeof item === "object" ? Number(item.qty || 1) : 1;
        const key = normalizeName(name);
        if (key) map.set(key, (map.get(key) || 0) + qty);
      });
      setItems(Array.from(map.entries()).map(([name, qty]) => ({ name, qty })));
    }
  }, [isOpen, windows]);

  // چک کردن زمان‌های رزرو شده در تاریخ انتخاب شده
  useEffect(() => {
    if (!bookingDate) return;
    const dateStr = bookingDate.format("YYYY/MM/DD");
    (async () => {
      try {
        const res = await fetch(`/api/reserved-times?date=${dateStr}`);
        const data = await res.json();
        setReservedTimes(data.times || []);
      } catch {
        setReservedTimes([]);
      }
    })();
  }, [bookingDate]);

  const windowsText = useMemo(() => {
    return items
      .filter((it) => it.qty > 0)
      .map((it) => (it.qty > 1 ? `${it.name} (${it.qty})` : it.name))
      .join("، ");
  }, [items]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!trackingCode || !bookingDate || !bookingTime) {
      return setErrors({ form: "لطفاً تمامی فیلدها و تاریخ/ساعت را انتخاب کنید" });
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          carModel,
          tintType: `${brand} (${layer} - ${material})`, // ترکیب اطلاعات برای نمایش در مدیریت
          windows: windowsText,
          appointment: `${bookingDate.format("YYYY/MM/DD")} ساعت ${bookingTime}`,
          notes: `کد پیگیری بیعانه: ${trackingCode}`,
          totalPrice: totalPrice, // ارسال قیمت نهایی دقیق
        }),
      });

      if (res.ok) {
        setSuccessMessage("رزرو شما با موفقیت ثبت شد. منتظر تماس همکاران ما باشید.");
        resetStore?.();
        setTimeout(() => {
          onClose();
          router.push("/");
        }, 4000);
      } else {
        setErrors({ form: "خطا در ثبت سفارش. لطفاً دوباره تلاش کنید." });
      }
    } catch {
      setErrors({ form: "خطا در ارتباط با سرور" });
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4" dir="rtl">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose} />

      <div className="relative w-full max-w-5xl rounded-[3rem] border border-white/10 bg-zinc-950 shadow-2xl overflow-hidden max-h-[95vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/5 px-10 py-6 shrink-0">
          <div>
            <h2 className="text-2xl font-black text-white">تکمیل اطلاعات رزرو</h2>
            <p className="text-zinc-500 text-xs mt-1">لطفاً بیعانه را واریز و اطلاعات را وارد کنید</p>
          </div>
          <button onClick={onClose} className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 text-zinc-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {successMessage ? (
          <div className="p-20 text-center flex flex-col items-center justify-center space-y-6">
            <div className="h-20 w-20 bg-emerald-500/20 rounded-full flex items-center justify-center">
              <CheckCircle2 size={48} className="text-emerald-500" />
            </div>
            <p className="text-2xl text-white font-black">{successMessage}</p>
            <p className="text-zinc-400">در حال انتقال به صفحه اصلی...</p>
          </div>
        ) : (
          <div className="overflow-y-auto p-8 lg:p-12 grid lg:grid-cols-2 gap-12">
            
            {/* Form Section */}
            <div className="space-y-6">
              <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6 relative overflow-hidden">
                <CreditCard className="absolute -left-4 -bottom-4 h-24 w-24 text-amber-500/10 -rotate-12" />
                <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-3">شماره کارت جهت واریز بیعانه</p>
                
                <div className="flex items-center gap-4">
                  <span className="text-2xl text-white font-black tracking-widest" style={{ direction: "ltr" }}>
                    {formatCard(CARD_NUMBER)}
                  </span>
                  <button onClick={copyCard} className="p-2 bg-white/10 rounded-lg hover:bg-white/20 text-white transition">
                    <Copy size={18} />
                  </button>
                </div>
                <p className="text-sm text-zinc-400 mt-2 font-bold">بنام: {CARD_OWNER}</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 mr-2">کد پیگیری واریز</label>
                  <input
                    placeholder="کد ۶ تا ۸ رقمی فیش واریزی"
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value)}
                    className="w-full rounded-2xl bg-white/5 border border-white/10 p-4 text-white focus:border-amber-500 outline-none transition"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 mr-2 flex items-center gap-2">
                    <Calendar size={14} /> انتخاب تاریخ حضور
                  </label>
                  <DatePicker
                    calendar={persian}
                    locale={persian_fa}
                    value={bookingDate}
                    onChange={setBookingDate}
                    inputClass="w-full rounded-2xl bg-white/5 border border-white/10 p-4 text-white focus:border-amber-500 outline-none transition"
                    placeholder="انتخاب روز..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 mr-2 flex items-center gap-2">
                    <Clock size={14} /> انتخاب ساعت
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((t) => (
                      <button
                        key={t}
                        type="button"
                        disabled={reservedTimes.includes(t)}
                        onClick={() => setBookingTime(t)}
                        className={`rounded-xl py-3 text-sm font-black transition ${
                          bookingTime === t
                            ? "bg-amber-500 text-black"
                            : "bg-white/5 text-zinc-500 hover:bg-white/10 disabled:opacity-20"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {errors.form && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-xs p-4 rounded-xl text-center font-bold">
                  {errors.form}
                </div>
              )}

              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="w-full rounded-2xl bg-amber-500 py-5 font-black text-black text-lg hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20 disabled:opacity-50"
              >
                {submitting ? "در حال ثبت اطلاعات..." : "تایید و ثبت نهایی رزرو"}
              </button>
            </div>

            {/* Receipt Section */}
            <div className="rounded-[2.5rem] bg-white/2 p-8 border border-white/5 flex flex-col">
              <h3 className="text-amber-500 font-black mb-6 flex items-center gap-2">
                <CheckCircle2 size={18} /> خلاصه سفارش شما
              </h3>

              <div className="space-y-4 grow">
                <DetailRow label="خودرو" value={carModel} />
                <DetailRow label="برند" value={brand} />
                <DetailRow label="مشخصات فیلم" value={`${layer} - ${material}`} />
                <DetailRow label="درصد تیرگی" value={`${tintPercent}%`} />
                <div className="pt-4 border-t border-white/5">
                  <label className="text-[10px] font-bold text-zinc-600 block mb-2 uppercase">شیشه‌های انتخاب شده</label>
                  <p className="text-sm text-zinc-300 leading-relaxed">{windowsText}</p>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10">
                <p className="text-[10px] font-black text-zinc-500 uppercase mb-2">مبلغ قابل پرداخت در محل</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-white">
                    {(totalPrice || 0).toLocaleString("fa-IR")}

                  </span>
                  <span className="text-sm font-bold text-zinc-400">تومان</span>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-white/[0.03]">
      <span className="text-xs font-bold text-zinc-500">{label}</span>
      <span className="text-sm font-black text-zinc-200">{value || "-"}</span>
    </div>
  );
}
