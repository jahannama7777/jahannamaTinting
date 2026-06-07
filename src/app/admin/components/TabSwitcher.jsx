"use client";

export default function TabSwitcher({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "orders", label: "سفارشات" },
    { id: "prices", label: "قیمت‌ها" },
    { id: "settings", label: "تنظیمات" },
  ];

  return (
    <div className="flex bg-white p-1 rounded-2xl border mb-8 max-w-md mx-auto font-bold shadow-sm">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex-1 py-2 rounded-xl transition-all duration-200
            ${
              activeTab === tab.id
                ? "bg-orange-500 text-white shadow-md"
                : "text-slate-500 hover:bg-slate-100"
            }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
