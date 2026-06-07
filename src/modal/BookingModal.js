"use client";

import React, { useEffect, useMemo, useState } from "react";
import { X, Copy, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

function normalizeName(s) {
  return String(s ?? "").trim().replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\s+/g, " ");
}

export default function BookingModal({ isOpen, onClose, carModel, brand, tintPercent, windows, resetStore }) {
  const router = useRouter();
  const CARD_NUMBER = "6037997512345678";
  const CARD_OWNER = "محمد رضایی";

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [trackingCode, setTrackingCode] = useState("");
  const [bookingDate, setBookingDate] = useState(null);
  const [bookingTime, setBookingTime] = useState("");
  const [reservedTimes, setReservedTimes] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errors, setErrors] = useState({ name: "", phone: "", form: "" });

  const [items, setItems] = useState([]);
  const [priceMap, setPriceMap] = useState(null);

  const timeSlots = ["10:00", "12:00", "14:00", "16:00", "18:00", "20:00"];

  const formatCard = (num) => num.replace(/(\d{4})/g, "$1 ").trim();
  const copyCard = async () => { try { await navigator.clipboard.writeText(CARD_NUMBER); } catch {} };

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

  useEffect(() => {
    if (!isOpen) return;
    (async () => {
      try {
        const res = await fetch("/api/prices", { cache: "no-store" });
        const data = await res.json();
        let map = {};
        const source = data.windows || data;
        if (Array.isArray(source)) {
          source.forEach((p) => {
            const k = normalizeName(p?.WindowName || p?.name);
            const v = Number(p?.UnitPrice || p?.unitPrice || 0);
            if (k) map[k] = v;
          });
        }
        setPriceMap(map);
      } catch { setPriceMap({}); }
    })();
  }, [isOpen]);

  useEffect(() => {
    if (!bookingDate) return;
    const dateStr = bookingDate.format("YYYY/MM/DD");
    (async () => {
      try {
        const res = await fetch(`/api/reserved-times?date=${dateStr}`);
        const data = await res.json();
        setReservedTimes(data.times || []);
      } catch { setReservedTimes([]); }
    })();
  }, [bookingDate]);

  // -------------------------------
  //   محاسبه مبلغ — نسخه کامل و صحیح
  // -------------------------------
  const computedTotalPrice = useMemo(() => {
    // اگر priceMap از API آمده باشد
    if (priceMap && Object.keys(priceMap).length > 0) {
      return items.reduce((sum, it) => {
        const price = Number(priceMap[normalizeName(it.name)] ?? 0);
        return sum + it.qty * price;
      }, 0);
    }

    // fallback — اگر API نرسیده باشد
    return items.reduce((sum, it) => {
      const win = windows?.find((w) =>
        normalizeName(typeof w === "object" ? w.name : w) ===
        normalizeName(it.name)
      );

      const price = Number(win?.UnitPrice || win?.price || 0);
      return sum + it.qty * price;
    }, 0);
  }, [items, priceMap, windows]);
  // -------------------------------

  const windowsText = useMemo(() => {
    return items.filter(it => it.qty > 0).map(it => it.qty > 1 ? `${it.name} (${it.qty})` : it.name).join("، ");
  }, [items]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!customerName || customerName.length < 3) return setErrors(p => ({ ...p, name: "نام الزامی است" }));
    if (!/^09\d{9}$/.test(customerPhone)) return setErrors(p => ({ ...p, phone: "موبایل نامعتبر" }));
    if (!trackingCode || !bookingDate || !bookingTime) return setErrors(p => ({ ...p, form: "تمامی فیلدها الزامی است" }));

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    fullName: customerName,
    phone: customerPhone,
    carModel,
    tintType: brand,
    windows: windowsText,
    appointment: `${bookingDate.format("YYYY/MM/DD")} ساعت ${bookingTime}`,
    notes: `کد پیگیری: ${trackingCode}`,
    totalPrice: computedTotalPrice // حتما این فیلد ارسال شود
  }),
});

      if (res.ok) {
        localStorage.setItem("userPhone", customerPhone);
        setSuccessMessage("رزرو شما با موفقیت ثبت شد. تیم ما حداکثر تا ۲ ساعت آینده برای هماهنگی با شما تماس خواهد گرفت.");
        resetStore?.();
        setTimeout(() => { onClose(); router.push("/"); }, 5000);
      }
    } catch { setErrors(p => ({ ...p, form: "خطا در برقراری ارتباط" })); }
    setSubmitting(false);
  };

  if (!isOpen) return null;

// ... (بخش import ها و منطق کد ثابت است)

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-sm" onClick={onClose} />
      
      {/* Container اصلی با محدودیت ارتفاع */}
      <div className="relative w-full max-w-5xl rounded-[2.5rem] border border-white/10 bg-zinc-900 shadow-2xl overflow-hidden max-h-[95vh] flex flex-col">
        
        {/* Header ثابت */}
        <div className="flex items-center justify-between border-b border-white/5 px-8 py-5 shrink-0">
          <h2 className="text-xl font-black text-white">ثبت نهایی رزرو آنلاین</h2>
          <button onClick={onClose} className="text-zinc-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {successMessage ? (
          <div className="p-20 text-center flex flex-col items-center justify-center space-y-6">
            <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-500">
              <CheckCircle2 size={48} />
            </div>
            <p className="text-xl text-white font-bold max-w-md leading-relaxed">{successMessage}</p>
            <p className="text-zinc-500 text-sm animate-pulse">در حال انتقال به صفحه اصلی...</p>
          </div>
        ) : (
          /* بخش محتوا با اسکرول داخلی */
          <div className="overflow-y-auto custom-scrollbar p-6 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-2 items-start">
              
              {/* ستون اول: فرم رزرو */}
              <div className="space-y-4">
                <div className="space-y-4">
                  <input 
                    placeholder="نام و نام خانوادگی" 
                    value={customerName} 
                    onChange={e => setCustomerName(e.target.value)} 
                    className="w-full rounded-xl bg-white/5 border border-white/10 p-4 text-white focus:border-amber-500 outline-none transition-all" 
                  />

                  <input 
                    placeholder="شماره موبایل (۰۹...)" 
                    value={customerPhone} 
                    onChange={e => setCustomerPhone(e.target.value)} 
                    className="w-full rounded-xl bg-white/5 border border-white/10 p-4 text-white focus:border-amber-500 outline-none transition-all" 
                  />

                  <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 text-center">
                    <p className="text-[10px] text-zinc-400 uppercase tracking-widest">واریز بیعانه</p>
                    <div className="flex items-center justify-center gap-3 mt-1">
                      <p className="text-lg font-black text-amber-500 tracking-[0.25em]">{formatCard(CARD_NUMBER)}</p>
                      <button onClick={copyCard} className="text-zinc-400 hover:text-amber-500 transition-colors">
                        <Copy size={18}/>
                      </button>
                    </div>
                    <p className="text-xs text-zinc-500 mt-1 font-medium">بنام: {CARD_OWNER}</p>
                  </div>

                  <input 
                    placeholder="کد پیگیری واریز" 
                    value={trackingCode} 
                    onChange={e => setTrackingCode(e.target.value)} 
                    className="w-full rounded-xl bg-white/5 border border-white/10 p-4 text-white focus:border-amber-500 outline-none" 
                  />

                  <div className="relative">
                    <DatePicker 
                      calendar={persian} 
                      locale={persian_fa} 
                      value={bookingDate} 
                      onChange={setBookingDate} 
                      inputClass="w-full rounded-xl bg-white/5 border border-white/10 p-4 text-white outline-none focus:border-amber-500" 
                      placeholder="تاریخ رزرو" 
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map(t => (
                      <button 
                        key={t} 
                        type="button"
                        disabled={reservedTimes.includes(t)} 
                        onClick={() => setBookingTime(t)}
                        className={`rounded-xl py-3 text-xs font-bold transition-all ${
                          bookingTime === t ? "bg-amber-500 text-black scale-95" : "bg-white/5 text-zinc-400 hover:bg-white/10"
                        } ${reservedTimes.includes(t) && "opacity-20 cursor-not-allowed"}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {errors.form && <p className="text-rose-500 text-center text-xs font-bold">{errors.form}</p>}

                <button 
                  onClick={handleSubmit} 
                  disabled={submitting} 
                  className="w-full rounded-2xl bg-amber-500 hover:bg-amber-600 py-5 font-black text-black shadow-lg shadow-amber-500/20 transition-all active:scale-[0.98] disabled:opacity-50"
                >
                  {submitting ? "در حال ثبت اطلاعات..." : "تایید رزرو و پرداخت"}
                </button>
              </div>

              {/* ستون دوم: خلاصه سفارش */}
              <div className="lg:sticky lg:top-0 h-full">
                <div className="rounded-3xl bg-white/5 p-8 border border-white/10 flex flex-col justify-between min-h-100">
                  <div>
                    <h3 className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-6">جزئیات سفارش</h3>

                    <div className="space-y-4">
                        <div className="flex justify-between text-sm">
                            <span className="text-zinc-400">خودرو:</span>
                            <span className="text-white font-bold">{carModel || "انتخاب نشده"}</span>
                        </div>

                        <div className="flex justify-between text-sm">
                            <span className="text-zinc-400">نوع شیشه:</span>
                            <span className="text-white font-bold">{brand}</span>
                        </div>

                        <div className="flex justify-between text-sm">
                            <span className="text-zinc-400">درصد دودی:</span>
                            <span className="text-amber-500 font-bold">{tintPercent}</span>
                        </div>

                        <div className="border-t border-white/10 pt-4">
                            <p className="text-zinc-400 text-[10px] uppercase mb-2">نواحی انتخابی:</p>
                            <p className="text-white text-sm leading-relaxed font-medium">{windowsText || "موردی انتخاب نشده"}</p>
                        </div>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-white/10 flex flex-col gap-2">
                    <span className="text-zinc-400 text-xs">مبلغ نهایی قابل پرداخت:</span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black text-white">
                        {computedTotalPrice.toLocaleString("fa-IR")}
                        </span>
                        <span className="text-sm text-zinc-400 font-bold">تومان</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}
