"use client";

import React, { useState, useMemo, useCallback, useEffect } from "react";
import { Check, Layers, ShieldCheck, Tag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function BookingSection({ dbData }) {
  // بررسی وجود داده‌ها (جداول جدید هم اضافه شدند)
  if (!dbData || !dbData.vehicles?.length || !dbData.tints?.length || !dbData.windows?.length)
    return null;

  const { setItems, openBooking } = useCart();

  const [user, setUser] = useState(null);
  const [loginMessage, setLoginMessage] = useState("");

  const [carModel, setCarModel] = useState("");
  
  // State های جدید برای پارامترهای اضافه شده
  const [selectedVehicleId, setSelectedVehicleId] = useState(dbData.vehicles[0]?.Id);
  const [selectedTintId, setSelectedTintId] = useState(dbData.tints[0]?.Id);
  const [selectedLayerId, setSelectedLayerId] = useState(dbData.layers?.[0]?.Id);
  const [selectedMaterialId, setSelectedMaterialId] = useState(dbData.materials?.[0]?.Id);
  const [selectedBrandId, setSelectedBrandId] = useState(dbData.brands?.[0]?.Id);
  
  const [selectedWindows, setSelectedWindows] = useState([]);
  const [lachakiCount, setLachakiCount] = useState(2);



  useEffect(() => {
    fetch("/api/auth/session?t=" + Date.now(), {
      credentials: "include",
    })
      .then(res => res.json())
      .then(data => {
        if (data?.user) setUser(data.user);
      })
      .catch(() => setUser(null));
  }, []);

  const toggleWindow = useCallback((id) => {
    setSelectedWindows(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  }, []);

  const prepareWindowsData = () => {
    return selectedWindows
      .map(id => {
        const win = dbData.windows.find(w => w.Id === id);
        if (!win) return null;
        const name = win.WindowName.trim();
        return {
          name,
          qty: name.includes("لچکی") ? lachakiCount : 1
        };
      })
      .filter(Boolean);
  };

  // فرمول محاسباتی پیشرفته (۶ پارامتری)
  const totalPrice = useMemo(() => {
    let baseSum = 0;

    selectedWindows.forEach(id => {
      const win = dbData.windows.find(w => w.Id === id);
      if (!win) return;

      baseSum += win.WindowName.includes("لچکی")
        ? win.UnitPrice * lachakiCount
        : win.UnitPrice;
    });

    const veh = dbData.vehicles.find(v => v.Id === selectedVehicleId);
    const tint = dbData.tints.find(t => t.Id === selectedTintId);
    const layer = dbData.layers?.find(l => l.Id === selectedLayerId);
    const mat = dbData.materials?.find(m => m.Id === selectedMaterialId);
    const brand = dbData.brands?.find(b => b.Id === selectedBrandId);

    return Math.round(
      baseSum * 
      (veh?.Factor || 1) * 
      (tint?.Factor || 1) * 
      (layer?.Factor || 1) * 
      (mat?.Factor || 1) * 
      (brand?.Factor || 1)
    );
  }, [selectedWindows, selectedVehicleId, selectedTintId, selectedLayerId, selectedMaterialId, selectedBrandId, lachakiCount, dbData]);
  useEffect(() => {
  // اگر هیچ شیشه‌ای انتخاب نشده یا مبلغ صفر شد
  if (selectedWindows.length === 0 || totalPrice <= 0) {
    setItems([]);
  } else {
    setItems(prepareWindowsData());
  }
}, [totalPrice, selectedWindows, lachakiCount]);

  const handleConfirmSelections = () => {
    setItems(prepareWindowsData());
  };

  const handleOpenModal = () => {
    if (!user) {
      setLoginMessage("برای ثبت رزرو باید وارد حساب کاربری شوید یا ثبت‌نام کنید.");
      return;
    }

    setLoginMessage("");

openBooking({
  carModel: carModel || "نامشخص",
  brand: dbData.brands.find(b => b.Id === selectedBrandId)?.BrandName,
  layer: dbData.layers.find(l => l.Id === selectedLayerId)?.LayerName,
  material: dbData.materials.find(m => m.Id === selectedMaterialId)?.MaterialName,
  tintPercent: dbData.tints.find(t => t.Id === selectedTintId)?.TintPercent,
  windows: prepareWindowsData(),
  totalPrice: totalPrice,   // ✅ این خط خیلی مهم است
  resetStore: () => {
    setSelectedWindows([]);
    setCarModel("");
    setItems([]);
  }
});
  };

  return (
    <section id="calculator" className="mx-auto max-w-7xl px-6 py-20 lg:px-12" dir="rtl">
      <h2 className="text-2xl my-10 text-neutral-800 md:text-4xl font-black text-center">
        استعلام قیمت و رزرو آنلاین
      </h2>

      <div className="grid gap-12 lg:grid-cols-[1.2fr_.8fr]">
        <div className="space-y-8">
          
          {/* ۱. نوع خودرو */}
          <div className="rounded-[2.5rem] border border-zinc-100 p-8 shadow-sm bg-white">
            <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600">۱</span>
              نوع اتاق خودرو
            </label>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {dbData.vehicles.map(v => (
                <button
                  key={v.Id}
                  onClick={() => setSelectedVehicleId(v.Id)}
                  className={`rounded-2xl py-4 text-xs font-black transition ${
                    selectedVehicleId === v.Id
                      ? "bg-amber-500 text-black shadow-lg shadow-amber-500/20"
                      : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200"
                  }`}
                >
                  {v.VehicleTypeName}
                </button>
              ))}
            </div>
          </div>

          {/* ۲. لایه و متریال (بخش جدید) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[2.5rem] border border-zinc-100 p-8 shadow-sm bg-white">
              <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2 mb-6">
                <Layers className="w-4 h-4" /> تعداد لایه
              </label>
              <div className="flex gap-2">
                {dbData.layers?.map(l => (
                  <button
                    key={l.Id}
                    onClick={() => setSelectedLayerId(l.Id)}
                    className={`flex-1 rounded-2xl py-4 text-xs font-black transition ${
                      selectedLayerId === l.Id ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-500"
                    }`}
                  >
                    {l.LayerName}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[2.5rem] border border-zinc-100 p-8 shadow-sm bg-white">
              <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2 mb-6">
                <ShieldCheck className="w-4 h-4" /> نوع متریال
              </label>
              <div className="flex flex-wrap gap-2">
                {dbData.materials?.map(m => (
                  <button
                    key={m.Id}
                    onClick={() => setSelectedMaterialId(m.Id)}
                    className={`px-4 rounded-2xl py-4 text-xs font-black transition ${
                      selectedMaterialId === m.Id ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-500"
                    }`}
                  >
                    {m.MaterialName}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ۳. درصد تیرگی */}
          <div className="rounded-[2.5rem] border border-zinc-100 p-8 shadow-sm bg-white">
            <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">
              ۳. میزان تیرگی (دودی)
            </label>
            <div className="mt-6 grid grid-cols-3 gap-4">
              {dbData.tints.map(t => (
                <button
                  key={t.Id}
                  onClick={() => setSelectedTintId(t.Id)}
                  className={`rounded-3xl border-2 py-5 transition ${
                    selectedTintId === t.Id
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-100 text-zinc-400 hover:border-zinc-300"
                  }`}
                >
                  <span className="text-xl font-black">{t.TintPercent}%</span>
                </button>
              ))}
            </div>
          </div>

          {/* ۴. انتخاب شیشه‌ها */}
          <div className="rounded-[2.5rem] border border-zinc-100 p-8 shadow-sm bg-white">
            <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">
              ۴. انتخاب شیشه‌ها
            </label>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {dbData.windows.map(w => {
                const selected = selectedWindows.includes(w.Id);
                return (
                  <div key={w.Id} className="space-y-2">
                    <button
                      onClick={() => toggleWindow(w.Id)}
                      className={`flex w-full items-center justify-between rounded-2xl border-2 p-5 transition ${
                        selected
                          ? "border-amber-500 bg-amber-50/50 text-zinc-900"
                          : "border-zinc-100 text-zinc-700 hover:border-zinc-300"
                      }`}
                    >
                      <div className="text-right">
                        <p className="font-black text-sm">{w.WindowName}</p>
                      </div>
                      <div className={`h-6 w-6 rounded-full border flex items-center justify-center ${
                        selected ? "bg-amber-500 border-amber-500" : "border-zinc-300"
                      }`}>
                        {selected && <Check className="h-3 w-3 text-black" />}
                      </div>
                    </button>
                    {selected && w.WindowName.includes("لچکی") && (
                      <div className="flex items-center justify-between px-4 py-2 bg-zinc-50 rounded-xl">
                        <span className="text-[10px] font-bold text-zinc-500">تعداد لچکی:</span>
                        <input
                          type="number" min="1" value={lachakiCount}
                          onChange={e => setLachakiCount(Math.max(1, parseInt(e.target.value) || 1))}
                          className="w-10 bg-transparent text-center font-bold text-zinc-900 text-sm"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* سایدبار خلاصه */}
        <aside className="sticky top-10 h-fit rounded-[3.5rem] bg-zinc-950 p-10 text-white">
          <h3 className="text-xl font-black text-amber-500 border-b border-white/10 pb-6">خلاصه رزرو</h3>
          
          <div className="mt-8 space-y-5">
            <SummaryRow label="نوع بدنه" value={dbData.vehicles.find(v => v.Id === selectedVehicleId)?.VehicleTypeName} />
            <SummaryRow label="تعداد لایه" value={dbData.layers?.find(l => l.Id === selectedLayerId)?.LayerName} />
            <SummaryRow label="متریال" value={dbData.materials?.find(m => m.Id === selectedMaterialId)?.MaterialName} />
            
            <div className="pt-2">
              <label className="text-[10px] font-bold text-zinc-500 block mb-2 uppercase">برند فیلم</label>
              <select 
                value={selectedBrandId} 
                onChange={(e) => setSelectedBrandId(Number(e.target.value))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-amber-500"
              >
                {dbData.brands?.map(b => (
                  <option key={b.Id} value={b.Id} className="bg-zinc-900">{b.BrandName}</option>
                ))}
              </select>
            </div>

            <div className="pt-2">
              <label className="text-[10px] font-bold text-zinc-500 block mb-2 uppercase">مدل دقیق خودرو</label>
              <input
                type="text" value={carModel} placeholder="مثلاً بنز S500"
                onChange={e => setCarModel(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm"
              />
            </div>
          </div>

          <div className="mt-12 rounded-[2.5rem] bg-amber-500 p-8 text-black">
            <p className="text-[10px] font-black uppercase opacity-70">هزینه نهایی برآورد شده</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-5xl font-black italic">{(totalPrice || 0).toLocaleString("fa-IR")}
</span>
              <span className="text-sm font-bold">تومان</span>
            </div>
          </div>

          <button
            onClick={handleOpenModal}
            disabled={selectedWindows.length === 0}
            className="mt-10 w-full rounded-2xl bg-white py-6 font-black text-black disabled:opacity-40 hover:bg-zinc-100 transition-colors"
          >
            ثبت رزرو آنلاین
          </button>

          {loginMessage && <p className="mt-4 text-sm text-red-400 text-center font-bold">{loginMessage}</p>}
        </aside>
      </div>
    </section>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between border-b border-white/5 pb-4">
      <span className="text-xs font-bold text-zinc-500">{label}</span>
      <span className="text-sm font-black text-zinc-100">{value || "-"}</span>
    </div>
  );
}
