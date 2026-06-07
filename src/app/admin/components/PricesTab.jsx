"use client";
import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

/* ================================================================
   ICONS
================================================================ */
const Icon = {
  plus: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
      <path d="M12 5v14M5 12h14" strokeLinecap="round"/>
    </svg>
  ),
  save: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
      <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M17 21v-8H7v8M7 3v5h8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  trash: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  window: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
      <rect x="3" y="3" width="18" height="18" rx="2" strokeLinecap="round"/>
      <path d="M3 9h18M9 21V9" strokeLinecap="round"/>
    </svg>
  ),
  car: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
      <path d="M5 17H3v-5l2-5h14l2 5v5h-2M5 17h14M5 17a2 2 0 100 4 2 2 0 000-4zm14 0a2 2 0 100 4 2 2 0 000-4z" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  tint: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" strokeLinecap="round"/>
      <path d="M12 2v20M2 12h20" strokeLinecap="round" strokeDasharray="2 3"/>
    </svg>
  ),
  calc: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
      <rect x="4" y="2" width="16" height="20" rx="2" strokeLinecap="round"/>
      <path d="M8 6h8M8 10h2M12 10h2M16 10h.01M8 14h2M12 14h2M16 14h2M8 18h2M12 18h2M16 18h2" strokeLinecap="round"/>
    </svg>
  ),
  spinner: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 animate-spin">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeLinecap="round"/>
    </svg>
  ),
  tag: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="7" cy="7" r="1.5" fill="currentColor"/>
    </svg>
  ),
};

/* ================================================================
   BADGE
================================================================ */
function Badge({ children, color = "slate" }) {
  const colors = {
    orange: "bg-orange-100 text-orange-600",
    green:  "bg-emerald-100 text-emerald-600",
    blue:   "bg-blue-100 text-blue-600",
    slate:  "bg-slate-100 text-slate-500",
  };
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg ${colors[color]}`}>
      {children}
    </span>
  );
}

/* ================================================================
   SECTION CARD
================================================================ */
function SectionCard({ title, subtitle, icon, accent, count, children, onAdd, onSave, isDirty, isSaving }) {
  const accents = {
    orange: { border: "border-t-orange-500", badge: "orange", dot: "bg-orange-500" },
    blue:   { border: "border-t-blue-500",   badge: "blue",   dot: "bg-blue-500"   },
    teal:   { border: "border-t-teal-500",   badge: "green",  dot: "bg-teal-500"   },
  };
  const a = accents[accent] ?? accents.orange;

  return (
    <div className={`bg-white rounded-2xl border border-slate-200 border-t-4 ${a.border} shadow-sm overflow-hidden`}>

      {/* Header */}
      <div className="px-6 py-4 flex items-center justify-between gap-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${a.dot} text-white`}>
            {icon}
          </div>
          <div>
            <h2 className="font-bold text-slate-800 text-sm leading-none">{title}</h2>
            {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
          {count != null && (
            <Badge color={a.badge}>{count} مورد</Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          {onAdd && (
            <button
              onClick={onAdd}
              className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold px-3 py-2 rounded-xl transition-colors"
            >
              {Icon.plus}
              افزودن
            </button>
          )}
          {onSave && (
            <button
              onClick={onSave}
              disabled={!isDirty || isSaving}
              className="flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors shadow-sm shadow-orange-200"
            >
              {isSaving ? Icon.spinner : Icon.save}
              {isSaving ? "در حال ذخیره..." : "ذخیره"}
            </button>
          )}
        </div>
      </div>

      {/* Table Header */}
      <div className="px-6 pt-4">
        {children}
      </div>

    </div>
  );
}

/* ================================================================
   TABLE ROW — Windows
================================================================ */
function WindowRow({ item, onUpdate, onDelete }) {
  return (
    <div className="group flex items-center gap-3 bg-slate-50 hover:bg-orange-50/50 border border-transparent hover:border-orange-100 rounded-xl px-4 py-3 transition-all">
      <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
      <input
        className="flex-1 bg-transparent text-sm font-semibold text-slate-700 focus:outline-none focus:bg-white focus:border focus:border-orange-300 focus:rounded-lg focus:px-2 focus:py-1 transition-all"
        value={item.WindowName}
        onChange={e => onUpdate("WindowName", e.target.value)}
      />
      <div className="flex items-center gap-1 text-slate-400 text-xs">
        {Icon.tag}
        <span>قیمت پایه</span>
      </div>
      <div className="relative flex items-center">
        <input
          type="number"
          className="w-36 bg-white border border-slate-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 text-sm font-bold text-slate-800 text-center rounded-xl px-3 py-2 outline-none transition-all"
          value={item.UnitPrice ?? 0}
          onChange={e => onUpdate("UnitPrice", Number(e.target.value))}
        />
        <span className="absolute -left-8 text-xs text-slate-400 font-medium">تومان</span>
      </div>
      {!item.IsNew && (
        <button
          onClick={onDelete}
          className="opacity-0 group-hover:opacity-100 w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
        >
          {Icon.trash}
        </button>
      )}
      {item.IsNew && <div className="w-8" />}
    </div>
  );
}

/* ================================================================
   TABLE ROW — Vehicles
================================================================ */
function VehicleRow({ item, onUpdate, onDelete }) {
  return (
    <div className="group flex items-center gap-3 bg-slate-50 hover:bg-blue-50/50 border border-transparent hover:border-blue-100 rounded-xl px-4 py-3 transition-all">
      <div className="w-2 h-2 rounded-full bg-blue-400 shrink-0" />
      <input
        className="flex-1 bg-transparent text-sm font-semibold text-slate-700 focus:outline-none focus:bg-white focus:border focus:border-blue-300 focus:rounded-lg focus:px-2 focus:py-1 transition-all"
        value={item.VehicleTypeName}
        onChange={e => onUpdate("VehicleTypeName", e.target.value)}
      />
      <div className="flex items-center gap-1 text-slate-400 text-xs">
        <span>ضریب</span>
      </div>
      <input
        type="number"
        step="0.01"
        className="w-24 bg-white border border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm font-bold text-slate-800 text-center rounded-xl px-3 py-2 outline-none transition-all"
        value={item.Factor ?? 1}
        onChange={e => onUpdate("Factor", Number(e.target.value))}
      />
      {!item.IsNew && (
        <button
          onClick={onDelete}
          className="opacity-0 group-hover:opacity-100 w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
        >
          {Icon.trash}
        </button>
      )}
      {item.IsNew && <div className="w-8" />}
    </div>
  );
}

/* ================================================================
   TABLE ROW — Tints
================================================================ */
function TintRow({ item, onUpdate, onDelete }) {
  const pct = item.TintPercent;
  const darkness = Math.round((100 - pct) * 0.7);

  return (
    <div className="group flex items-center gap-3 bg-slate-50 hover:bg-teal-50/50 border border-transparent hover:border-teal-100 rounded-xl px-4 py-3 transition-all">
      {/* Visual tint swatch */}
      <div
        className="w-8 h-6 rounded-md border border-slate-300 shrink-0"
        style={{ background: `rgba(0,0,0,${darkness / 100})` }}
      />
      <div className="flex items-center gap-1.5">
        <input
          type="number"
          className="w-20 bg-white border border-slate-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 text-sm font-bold text-slate-800 text-center rounded-xl px-2 py-2 outline-none transition-all"
          value={item.TintPercent}
          onChange={e => onUpdate("TintPercent", Number(e.target.value))}
        />
        <span className="text-sm text-slate-500 font-semibold">٪ دودی</span>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-1 text-slate-400 text-xs">
        <span>ضریب</span>
      </div>
      <input
        type="number"
        step="0.01"
        className="w-24 bg-white border border-slate-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 text-sm font-bold text-slate-800 text-center rounded-xl px-3 py-2 outline-none transition-all"
        value={item.Factor ?? 1}
        onChange={e => onUpdate("Factor", Number(e.target.value))}
      />
      {!item.IsNew && (
        <button
          onClick={onDelete}
          className="opacity-0 group-hover:opacity-100 w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
        >
          {Icon.trash}
        </button>
      )}
      {item.IsNew && <div className="w-8" />}
    </div>
  );
}

/* ================================================================
   MAIN COMPONENT
================================================================ */
export default function PricesTab({ initialData, isLoading }) {

  const qc = useQueryClient();

  const [data, setData] = useState({ windows: [], vehicles: [], tints: [] });
  const [isDirty, setIsDirty] = useState(false);
  const [error, setError] = useState(null);
  const [selectedWindowId,  setSelectedWindowId]  = useState(null);
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  const [selectedTintId,    setSelectedTintId]    = useState(null);

  /* ---------- sync ---------- */
  useEffect(() => {
    if (!initialData) return;
    const safeData = {
      windows:  Array.isArray(initialData.windows)  ? initialData.windows  : [],
      vehicles: Array.isArray(initialData.vehicles) ? initialData.vehicles : [],
      tints:    Array.isArray(initialData.tints)    ? initialData.tints    : [],
    };
    setData(safeData);
    setSelectedWindowId(safeData.windows[0]?.Id   ?? null);
    setSelectedVehicleId(safeData.vehicles[0]?.Id ?? null);
    setSelectedTintId(safeData.tints[0]?.Id       ?? null);
  }, [initialData]);

  /* ---------- live price ---------- */
  const selectedWindow  = data.windows.find(w => w.Id === selectedWindowId);
  const selectedVehicle = data.vehicles.find(v => v.Id === selectedVehicleId);
  const selectedTint    = data.tints.find(t => t.Id === selectedTintId);

  const finalPrice = (() => {
    const b = selectedWindow?.UnitPrice;
    const v = selectedVehicle?.Factor;
    const t = selectedTint?.Factor;
    if (!b || !v || !t) return 0;
    return Math.round(b * v * t);
  })();

  /* ---------- mutation ---------- */
  const mutation = useMutation({
    mutationFn: async (payload) => {
      const res = await fetch("/api/prices", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "خطا در ذخیره");
      }
      return res.json();
    },
    onMutate: async (newData) => {
      await qc.cancelQueries({ queryKey: ["prices"] });
      const previous = qc.getQueryData(["prices"]);
      qc.setQueryData(["prices"], newData);
      return { previous };
    },
    onError: (err, _, context) => {
      qc.setQueryData(["prices"], context?.previous);
      setError(err.message);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["prices"] });
      setIsDirty(false);
      setError(null);
    },
  });

  /* ---------- delete ---------- */
  const deleteRow = async (table, id) => {
    const res = await fetch("/api/prices", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ table, id }),
    });
    if (!res.ok) {
      const err = await res.json();
      setError(err.error || "خطا در حذف");
      return;
    }
    qc.invalidateQueries({ queryKey: ["prices"] });
  };

  /* ---------- update / add ---------- */
  const updateField = (type, id, field, value) => {
    setData(prev => ({
      ...prev,
      [type]: prev[type].map(item => item.Id === id ? { ...item, [field]: value } : item),
    }));
    setIsDirty(true);
  };

  const addRow = (type) => {
    const tempId = Date.now();
    const newItem = { Id: tempId, IsNew: true };
    if (type === "windows")  { newItem.WindowName = "شیشه جدید";    newItem.UnitPrice = 0; }
    if (type === "vehicles") { newItem.VehicleTypeName = "نوع خودرو"; newItem.Factor = 1;  }
    if (type === "tints")    { newItem.TintPercent = 20;              newItem.Factor = 1;  }
    setData(prev => ({ ...prev, [type]: [...prev[type], newItem] }));
    setIsDirty(true);
  };

  /* ---------- loading ---------- */
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <div className="w-10 h-10 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin" />
        <p className="text-sm font-semibold text-slate-400">در حال دریافت اطلاعات...</p>
      </div>
    );
  }

  return (
    <div className="space-y-5" dir="rtl">

      {/* ---- Success toast ---- */}
      {mutation.isSuccess && (
        <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold px-4 py-3 rounded-xl">
          <span className="text-base">✅</span>
          تغییرات با موفقیت ذخیره شد.
        </div>
      )}

      {/* ---- Error toast ---- */}
      {error && (
        <div className="flex items-center justify-between bg-red-50 border border-red-200 text-red-600 text-sm font-semibold px-4 py-3 rounded-xl">
          <div className="flex items-center gap-2">
            <span>⚠️</span>
            {error}
          </div>
          <button onClick={() => setError(null)} className="text-red-400 hover:text-red-600 text-lg leading-none">×</button>
        </div>
      )}

      {/* ---- Dirty banner ---- */}
      {isDirty && !mutation.isPending && (
        <div className="flex items-center justify-between bg-orange-50 border border-orange-200 text-orange-700 text-sm font-semibold px-4 py-3 rounded-xl">
          <span>تغییرات ذخیره‌نشده دارید</span>
          <button
            onClick={() => mutation.mutate(data)}
            className="flex items-center gap-1.5 bg-orange-500 text-white text-xs font-bold px-4 py-1.5 rounded-lg hover:bg-orange-600 transition-colors"
          >
            {Icon.save}
            ذخیره همه
          </button>
        </div>
      )}

      {/* ================= WINDOWS ================= */}
      <SectionCard
        title="تعرفه پایه شیشه‌ها"
        subtitle="قیمت پایه هر نوع شیشه به تومان"
        icon={Icon.window}
        accent="orange"
        count={data.windows.length}
        onAdd={() => addRow("windows")}
        onSave={() => mutation.mutate(data)}
        isDirty={isDirty}
        isSaving={mutation.isPending}
      >
        <div className="space-y-2 pb-4">
          {data.windows.length === 0 && (
            <EmptyState text="هنوز شیشه‌ای اضافه نشده" />
          )}
          {data.windows.map(w => (
            <WindowRow
              key={w.Id}
              item={w}
              onUpdate={(field, val) => updateField("windows", w.Id, field, val)}
              onDelete={() => deleteRow("window", w.Id)}
            />
          ))}
        </div>
      </SectionCard>

      {/* ================= VEHICLES ================= */}
      <SectionCard
        title="ضرایب نوع خودرو"
        subtitle="ضریب قیمت بر اساس نوع خودرو"
        icon={Icon.car}
        accent="blue"
        count={data.vehicles.length}
        onAdd={() => addRow("vehicles")}
        onSave={() => mutation.mutate(data)}
        isDirty={isDirty}
        isSaving={mutation.isPending}
      >
        <div className="space-y-2 pb-4">
          {data.vehicles.length === 0 && (
            <EmptyState text="هنوز نوع خودرویی اضافه نشده" />
          )}
          {data.vehicles.map(v => (
            <VehicleRow
              key={v.Id}
              item={v}
              onUpdate={(field, val) => updateField("vehicles", v.Id, field, val)}
              onDelete={() => deleteRow("vehicle", v.Id)}
            />
          ))}
        </div>
      </SectionCard>

      {/* ================= TINTS ================= */}
      <SectionCard
        title="ضرایب درصد دودی"
        subtitle="ضریب قیمت بر اساس درصد دودی شیشه"
        icon={Icon.tint}
        accent="teal"
        count={data.tints.length}
        onAdd={() => addRow("tints")}
        onSave={() => mutation.mutate(data)}
        isDirty={isDirty}
        isSaving={mutation.isPending}
      >
        <div className="space-y-2 pb-4">
          {data.tints.length === 0 && (
            <EmptyState text="هنوز درصد دودی اضافه نشده" />
          )}
          {data.tints.map(t => (
            <TintRow
              key={t.Id}
              item={t}
              onUpdate={(field, val) => updateField("tints", t.Id, field, val)}
              onDelete={() => deleteRow("tint", t.Id)}
            />
          ))}
        </div>
      </SectionCard>

      {/* ================= PRICE CALCULATOR ================= */}
      <div className="bg-white rounded-2xl border border-slate-200 border-t-4 border-t-emerald-500 shadow-sm overflow-hidden">

        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center">
            {Icon.calc}
          </div>
          <div>
            <h2 className="font-bold text-slate-800 text-sm leading-none">محاسبه زنده قیمت</h2>
            <p className="text-xs text-slate-400 mt-0.5">ترکیب شیشه + خودرو + دودی</p>
          </div>
        </div>

        <div className="p-6">

          {/* Selects */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 px-1">نوع شیشه</label>
              <select
                className="bg-slate-50 border border-slate-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 text-sm font-semibold text-slate-700 rounded-xl px-3 py-2.5 outline-none transition-all"
                value={selectedWindowId ?? ""}
                onChange={e => setSelectedWindowId(Number(e.target.value))}
              >
                {data.windows.map(w => (
                  <option key={w.Id} value={w.Id}>{w.WindowName}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 px-1">نوع خودرو</label>
              <select
                className="bg-slate-50 border border-slate-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 text-sm font-semibold text-slate-700 rounded-xl px-3 py-2.5 outline-none transition-all"
                value={selectedVehicleId ?? ""}
                onChange={e => setSelectedVehicleId(Number(e.target.value))}
              >
                {data.vehicles.map(v => (
                  <option key={v.Id} value={v.Id}>{v.VehicleTypeName}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 px-1">درصد دودی</label>
              <select
                className="bg-slate-50 border border-slate-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 text-sm font-semibold text-slate-700 rounded-xl px-3 py-2.5 outline-none transition-all"
                value={selectedTintId ?? ""}
                onChange={e => setSelectedTintId(Number(e.target.value))}
              >
                {data.tints.map(t => (
                  <option key={t.Id} value={t.Id}>دودی {t.TintPercent}٪</option>
                ))}
              </select>
            </div>

          </div>

          {/* Formula breakdown */}
          {selectedWindow && selectedVehicle && selectedTint && (
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-slate-500 font-medium">
              <span className="bg-orange-100 text-orange-700 font-bold px-3 py-1 rounded-lg">
                {selectedWindow.UnitPrice.toLocaleString()} ت
              </span>
              <span>×</span>
              <span className="bg-blue-100 text-blue-700 font-bold px-3 py-1 rounded-lg">
                {selectedVehicle.Factor}
              </span>
              <span>×</span>
              <span className="bg-teal-100 text-teal-700 font-bold px-3 py-1 rounded-lg">
                {selectedTint.Factor}
              </span>
              <span>=</span>
            </div>
          )}

          {/* Final price */}
          <div className="mt-4 flex items-end gap-3">
            <div className="text-4xl font-black text-emerald-600 tracking-tight">
              {finalPrice.toLocaleString()}
            </div>
            <div className="text-slate-400 font-semibold mb-1">تومان</div>
          </div>

          {finalPrice > 0 && (
            <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-linear-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-500"
                style={{ width: `${Math.min((finalPrice / 50000000) * 100, 100)}%` }}
              />
            </div>
          )}

        </div>
      </div>

    </div>
  );
}

/* ================================================================
   EMPTY STATE
================================================================ */
function EmptyState({ text }) {
  return (
    <div className="flex items-center justify-center py-8 text-slate-400 text-sm font-medium">
      {text}
    </div>
  );
}
