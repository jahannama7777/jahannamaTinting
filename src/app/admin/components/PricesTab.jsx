"use client";
import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

/* ================================================================
   ICONS
================================================================ */
const Icon = {
  plus: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  ),
  save: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
      <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 21v-8H7v8M7 3v5h8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  trash: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  window: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
      <rect x="3" y="3" width="18" height="18" rx="2" strokeLinecap="round" />
      <path d="M3 9h18M9 21V9" strokeLinecap="round" />
    </svg>
  ),
  car: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
      <path d="M5 17H3v-5l2-5h14l2 5v5h-2M5 17h14M5 17a2 2 0 100 4 2 2 0 000-4zm14 0a2 2 0 100 4 2 2 0 000-4z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  tint: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" strokeLinecap="round" />
      <path d="M12 2v20M2 12h20" strokeLinecap="round" strokeDasharray="2 3" />
    </svg>
  ),
  calc: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
      <rect x="4" y="2" width="16" height="20" rx="2" strokeLinecap="round" />
      <path d="M8 6h8M8 10h2M12 10h2M16 10h.01M8 14h2M12 14h2M16 14h2M8 18h2M12 18h2M16 18h2" strokeLinecap="round" />
    </svg>
  ),
  spinner: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 animate-spin">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeLinecap="round" />
    </svg>
  ),
  tag: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="7" cy="7" r="1.5" fill="currentColor" />
    </svg>
  ),
  layers: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
};

/* ================================================================
   BADGE & CARD COMPONENTS (Unchanged)
================================================================ */
function Badge({ children, color = "slate" }) {
  const colors = {
    orange: "bg-orange-100 text-orange-600",
    green: "bg-emerald-100 text-emerald-600",
    blue: "bg-blue-100 text-blue-600",
    purple: "bg-purple-100 text-purple-600",
    slate: "bg-slate-100 text-slate-500",
  };
  return <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg ${colors[color]}`}>{children}</span>;
}

function SectionCard({ title, subtitle, icon, accent, count, children, onAdd, onSave, isDirty, isSaving }) {
  const accents = {
    orange: { border: "border-t-orange-500", badge: "orange", dot: "bg-orange-500" },
    blue: { border: "border-t-blue-500", badge: "blue", dot: "bg-blue-500" },
    teal: { border: "border-t-teal-500", badge: "green", dot: "bg-teal-500" },
    purple: { border: "border-t-purple-500", badge: "purple", dot: "bg-purple-500" },
  };
  const a = accents[accent] ?? accents.orange;
  return (
    <div className={`bg-white rounded-2xl border border-slate-200 border-t-4 ${a.border} shadow-sm overflow-hidden`}>
      <div className="px-6 py-4 flex items-center justify-between gap-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${a.dot} text-white`}>{icon}</div>
          <div>
            <h2 className="font-bold text-slate-800 text-sm leading-none">{title}</h2>
            {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
          {count != null && <Badge color={a.badge}>{count} مورد</Badge>}
        </div>
        <div className="flex items-center gap-2">
          {onAdd && <button onClick={onAdd} className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold px-3 py-2 rounded-xl transition-colors">{Icon.plus} افزودن</button>}
          {onSave && <button onClick={onSave} disabled={!isDirty || isSaving} className="flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors shadow-sm shadow-orange-200">{isSaving ? Icon.spinner : Icon.save} {isSaving ? "در حال ذخیره..." : "ذخیره"}</button>}
        </div>
      </div>
      <div className="px-6 pt-4">{children}</div>
    </div>
  );
}

/* ================================================================
   ROW COMPONENTS (Including New Layer & Material Rows)
================================================================ */
function WindowRow({ item, onUpdate, onDelete }) {
  return (
    <div className="group flex items-center gap-3 bg-slate-50 hover:bg-orange-50/50 border border-transparent hover:border-orange-100 rounded-xl px-4 py-3 transition-all">
      <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
      <input className="flex-1 bg-transparent text-sm font-semibold text-slate-700 focus:outline-none focus:bg-white focus:border focus:border-orange-300 focus:rounded-lg focus:px-2 focus:py-1 transition-all" value={item.WindowName} onChange={(e) => onUpdate("WindowName", e.target.value)} />
      <div className="flex items-center gap-1 text-slate-400 text-xs">{Icon.tag} <span>قیمت پایه</span> </div>
      <div className="relative flex items-center">
        <input type="number" className="w-36 bg-white border border-slate-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 text-sm font-bold text-slate-800 text-center rounded-xl px-3 py-2 outline-none transition-all" value={item.UnitPrice ?? 0} onChange={(e) => onUpdate("UnitPrice", Number(e.target.value))} />
        <span className="absolute -left-8 text-xs text-slate-400 font-medium">تومان</span>
      </div>
      {!item.IsNew && <button onClick={onDelete} className="opacity-0 group-hover:opacity-100 w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all">{Icon.trash}</button>}
    </div>
  );
}

function GenericRow({ item, label, fieldName, accentColor, onUpdate, onDelete }) {
  return (
    <div className={`group flex items-center gap-3 bg-slate-50 hover:bg-${accentColor}-50/50 border border-transparent hover:border-${accentColor}-100 rounded-xl px-4 py-3 transition-all`}>
      <div className={`w-2 h-2 rounded-full bg-${accentColor}-400 shrink-0`} />
      <input className="flex-1 bg-transparent text-sm font-semibold text-slate-700 focus:outline-none focus:bg-white focus:border focus:border-blue-300 focus:rounded-lg focus:px-2 focus:py-1 transition-all" value={item[fieldName]} onChange={(e) => onUpdate(fieldName, e.target.value)} />
      <div className="flex items-center gap-1 text-slate-400 text-xs"><span>ضریب</span></div>
      <input type="number" step="0.01" className={`w-24 bg-white border border-slate-200 focus:border-${accentColor}-400 focus:ring-2 focus:ring-${accentColor}-100 text-sm font-bold text-slate-800 text-center rounded-xl px-3 py-2 outline-none transition-all`} value={item.Factor ?? 1} onChange={(e) => onUpdate("Factor", Number(e.target.value))} />
      {!item.IsNew && <button onClick={onDelete} className="opacity-0 group-hover:opacity-100 w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all">{Icon.trash}</button>}
    </div>
  );
}

function TintRow({ item, onUpdate, onDelete }) {
  const pct = item.TintPercent;
  const darkness = Math.round((100 - pct) * 0.7);
  return (
    <div className="group flex items-center gap-3 bg-slate-50 hover:bg-teal-50/50 border border-transparent hover:border-teal-100 rounded-xl px-4 py-3 transition-all">
      <div className="w-8 h-6 rounded-md border border-slate-300 shrink-0" style={{ background: `rgba(0,0,0,${darkness / 100})` }} />
      <div className="flex items-center gap-1.5">
        <input type="number" className="w-20 bg-white border border-slate-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 text-sm font-bold text-slate-800 text-center rounded-xl px-2 py-2 outline-none transition-all" value={item.TintPercent} onChange={(e) => onUpdate("TintPercent", Number(e.target.value))} />
        <span className="text-sm text-slate-500 font-semibold">٪ دودی</span>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-1 text-slate-400 text-xs"><span>ضریب</span></div>
      <input type="number" step="0.01" className="w-24 bg-white border border-slate-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 text-sm font-bold text-slate-800 text-center rounded-xl px-3 py-2 outline-none transition-all" value={item.Factor ?? 1} onChange={(e) => onUpdate("Factor", Number(e.target.value))} />
      {!item.IsNew && <button onClick={onDelete} className="opacity-0 group-hover:opacity-100 w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all">{Icon.trash}</button>}
    </div>
  );
}

/* ================================================================
   MAIN COMPONENT
================================================================ */
export default function PricesTab({ initialData, isLoading }) {
  const qc = useQueryClient();

  const [data, setData] = useState({
    windows: [],
    vehicles: [],
    layers: [],
    materials: [],
    tints: [],
    brands: [],
  });

  const [isDirty, setIsDirty] = useState(false);
  const [error, setError] = useState(null);

  // States for Calculator
  const [selectedWindowId, setSelectedWindowId] = useState(null);
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  const [selectedLayerId, setSelectedLayerId] = useState(null);
  const [selectedMaterialId, setSelectedMaterialId] = useState(null);
  const [selectedTintId, setSelectedTintId] = useState(null);
  const [selectedBrandId, setSelectedBrandId] = useState(null);

  /* ---------- sync ---------- */
  useEffect(() => {
    if (!initialData) return;
    const safeData = {
      windows: Array.isArray(initialData.windows) ? initialData.windows : [],
      vehicles: Array.isArray(initialData.vehicles) ? initialData.vehicles : [],
      layers: Array.isArray(initialData.layers) ? initialData.layers : [],
      materials: Array.isArray(initialData.materials) ? initialData.materials : [],
      tints: Array.isArray(initialData.tints) ? initialData.tints : [],
      brands: Array.isArray(initialData.brands) ? initialData.brands : [],
    };
    setData(safeData);
    setSelectedWindowId(safeData.windows[0]?.Id ?? null);
    setSelectedVehicleId(safeData.vehicles[0]?.Id ?? null);
    setSelectedLayerId(safeData.layers[0]?.Id ?? null);
    setSelectedMaterialId(safeData.materials[0]?.Id ?? null);
    setSelectedTintId(safeData.tints[0]?.Id ?? null);
    setSelectedBrandId(safeData.brands[0]?.Id ?? null);
  }, [initialData]);

  /* ---------- live price calculation ---------- */
  const sw = data.windows.find(w => w.Id === selectedWindowId);
  const sv = data.vehicles.find(v => v.Id === selectedVehicleId);
  const sl = data.layers.find(l => l.Id === selectedLayerId);
  const sm = data.materials.find(m => m.Id === selectedMaterialId);
  const st = data.tints.find(t => t.Id === selectedTintId);
  const sb = data.brands.find(b => b.Id === selectedBrandId);

  const finalPrice = (() => {
    const base = sw?.UnitPrice ?? 0;
    const vFact = sv?.Factor ?? 1;
    const lFact = sl?.Factor ?? 1;
    const mFact = sm?.Factor ?? 1;
    const tFact = st?.Factor ?? 1;
    const bFact = sb?.Factor ?? 1;

    if (!base) return 0;
    return Math.round(base * vFact * lFact * mFact * tFact * bFact);
  })();

  /* ---------- CRUD Logic (Unchanged) ---------- */
  const mutation = useMutation({
    mutationFn: async (payload) => {
      const res = await fetch("/api/prices", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error("خطا در ذخیره");
      return res.json();
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["prices"] }); setIsDirty(false); setError(null); },
  });

  const deleteRow = async (table, id) => {
    const res = await fetch("/api/prices", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ table, id }) });
    if (res.ok) qc.invalidateQueries({ queryKey: ["prices"] });
  };

  const updateField = (type, id, field, value) => {
    setData(prev => ({ ...prev, [type]: prev[type].map(item => item.Id === id ? { ...item, [field]: value } : item) }));
    setIsDirty(true);
  };

  const addRow = (type) => {
    const tempId = Date.now();
    const newItem = { Id: tempId, IsNew: true, Factor: 1 };
    if (type === "windows") newItem.WindowName = "شیشه جدید";
    if (type === "vehicles") newItem.VehicleTypeName = "نوع خودرو";
    if (type === "layers") newItem.LayerName = "تعداد لایه جدید";
    if (type === "materials") newItem.MaterialName = "نوع متریال جدید";
    if (type === "tints") newItem.TintPercent = 20;
    if (type === "brands") newItem.BrandName = "برند جدید";

    setData(prev => ({ ...prev, [type]: [...prev[type], newItem] }));
    setIsDirty(true);
  };

  if (isLoading) return <div className="py-24 text-center font-bold text-slate-400">در حال دریافت اطلاعات...</div>;

  return (
    <div className="space-y-6 text-neutral-600" dir="rtl">
      {/* Notifications */}
      {mutation.isSuccess && <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-xl">✅ ذخیره شد</div>}
      {isDirty && !mutation.isPending && <div className="bg-orange-50 border border-orange-200 text-orange-700 px-4 py-3 rounded-xl flex justify-between items-center"><span>تغییرات ذخیره‌نشده</span> <button onClick={() => mutation.mutate(data)} className="bg-orange-500 text-white px-4 py-1.5 rounded-lg text-xs">ذخیره همه</button></div>}

      {/* 1. WINDOWS */}
      <SectionCard title="تعرفه پایه شیشه‌ها" icon={Icon.window} accent="orange" count={data.windows.length} onAdd={() => addRow("windows")} onSave={() => mutation.mutate(data)} isDirty={isDirty} isSaving={mutation.isPending}>
        <div className="space-y-2 pb-4">{data.windows.map(w => <WindowRow key={w.Id} item={w} onUpdate={(f, v) => updateField("windows", w.Id, f, v)} onDelete={() => deleteRow("window", w.Id)} />)}</div>
      </SectionCard>

      {/* 2. VEHICLES */}
      <SectionCard title="ضرایب نوع خودرو" icon={Icon.car} accent="blue" count={data.vehicles.length} onAdd={() => addRow("vehicles")} onSave={() => mutation.mutate(data)} isDirty={isDirty} isSaving={mutation.isPending}>
        <div className="space-y-2 pb-4">{data.vehicles.map(v => <GenericRow key={v.Id} item={v} fieldName="VehicleTypeName" accentColor="blue" onUpdate={(f, v) => updateField("vehicles", v.Id, f, v)} onDelete={() => deleteRow("vehicle", v.Id)} />)}</div>
      </SectionCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 3. LAYERS (New) */}
        <SectionCard title="تعداد لایه" icon={Icon.layers} accent="purple" count={data.layers.length} onAdd={() => addRow("layers")} onSave={() => mutation.mutate(data)} isDirty={isDirty}>
          <div className="space-y-2 pb-4">{data.layers.map(l => <GenericRow key={l.Id} item={l} fieldName="LayerName" accentColor="purple" onUpdate={(f, v) => updateField("layers", l.Id, f, v)} onDelete={() => deleteRow("layer", l.Id)} />)}</div>
        </SectionCard>

        {/* 4. MATERIALS (New) */}
        <SectionCard title="نوع متریال (سرامیک/...)" icon={Icon.tint} accent="teal" count={data.materials.length} onAdd={() => addRow("materials")} onSave={() => mutation.mutate(data)} isDirty={isDirty}>
          <div className="space-y-2 pb-4">{data.materials.map(m => <GenericRow key={m.Id} item={m} fieldName="MaterialName" accentColor="teal" onUpdate={(f, v) => updateField("materials", m.Id, f, v)} onDelete={() => deleteRow("material", m.Id)} />)}</div>
        </SectionCard>
      </div>

      {/* 5. TINTS & BRANDS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="درصد دودی" icon={Icon.tint} accent="teal" count={data.tints.length} onAdd={() => addRow("tints")} onSave={() => mutation.mutate(data)} isDirty={isDirty}>
          <div className="space-y-2 pb-4">{data.tints.map(t => <TintRow key={t.Id} item={t} onUpdate={(f, v) => updateField("tints", t.Id, f, v)} onDelete={() => deleteRow("tint", t.Id)} />)}</div>
        </SectionCard>

        <SectionCard title="برند فیلم" icon={Icon.tag} accent="orange" count={data.brands.length} onAdd={() => addRow("brands")} onSave={() => mutation.mutate(data)} isDirty={isDirty}>
          <div className="space-y-2 pb-4">{data.brands.map(b => <GenericRow key={b.Id} item={b} fieldName="BrandName" accentColor="orange" onUpdate={(f, v) => updateField("brands", b.Id, f, v)} onDelete={() => deleteRow("brand", b.Id)} />)}</div>
        </SectionCard>
      </div>

      {/* ================= PRICE CALCULATOR ================= */}
      <div className="bg-white rounded-2xl border border-slate-200 border-t-4 border-t-emerald-500 shadow-sm">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center">{Icon.calc}</div>
          <h2 className="font-bold text-slate-800 text-sm">محاسبه زنده (۶ پارامتری)</h2>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            <CalcSelect label="نوع شیشه" value={selectedWindowId} onChange={setSelectedWindowId} options={data.windows} displayField="WindowName" />
            <CalcSelect label="نوع خودرو" value={selectedVehicleId} onChange={setSelectedVehicleId} options={data.vehicles} displayField="VehicleTypeName" />
            <CalcSelect label="تعداد لایه" value={selectedLayerId} onChange={setSelectedLayerId} options={data.layers} displayField="LayerName" />
            <CalcSelect label="نوع متریال" value={selectedMaterialId} onChange={setSelectedMaterialId} options={data.materials} displayField="MaterialName" />
            <CalcSelect label="درصد دودی" value={selectedTintId} onChange={setSelectedTintId} options={data.tints} displayField="TintPercent" isTint />
            <CalcSelect label="برند" value={selectedBrandId} onChange={setSelectedBrandId} options={data.brands} displayField="BrandName" />
          </div>

          <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl">
             <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-400">
                <span className="text-orange-500">{sw?.UnitPrice?.toLocaleString()}</span> 
                <span>×</span> <span className="text-blue-500">{sv?.Factor}</span>
                <span>×</span> <span className="text-purple-500">{sl?.Factor}</span>
                <span>×</span> <span className="text-teal-500">{sm?.Factor}</span>
                <span>×</span> <span className="text-teal-600">{st?.Factor}</span>
                <span>×</span> <span className="text-orange-600">{sb?.Factor}</span>
             </div>
             <div className="flex items-end gap-2">
                <span className="text-3xl font-black text-emerald-600">{finalPrice.toLocaleString()}</span>
                <span className="text-slate-400 text-xs font-bold mb-1">تومان</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CalcSelect({ label, value, onChange, options, displayField, isTint }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-bold text-slate-400 uppercase pr-1">{label}</label>
      <select className="bg-white border border-slate-200 text-xs font-bold text-slate-700 rounded-xl px-3 py-2 outline-none focus:border-emerald-400 transition-all" value={value ?? ""} onChange={(e) => onChange(Number(e.target.value))}>
        {options.map((opt) => (
          <option key={opt.Id} value={opt.Id}>{isTint ? `${opt[displayField]}٪ دودی` : opt[displayField]}</option>
        ))}
      </select>
    </div>
  );
}

function EmptyState({ text }) {
  return <div className="flex items-center justify-center py-8 text-slate-400 text-sm font-medium">{text}</div>;
}
