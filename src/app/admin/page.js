"use client";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import OrdersTab from "./components/OrdersTab";
import PricesTab from "./components/PricesTab";
import SettingsTab from "./components/SettingsTab";
import ContentTab from "./components/ContentTab";
import { Mail, Phone, Calendar, User, MessageSquare, LogOut } from "lucide-react"; // آیکون‌های اضافی اضافه شد

const Icon = {
  orders: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className="w-5 h-5"
    >
      <path
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"
        strokeLinecap="round"
      />
      <rect x="9" y="3" width="6" height="4" rx="1" strokeLinecap="round" />
      <path d="M9 12h6M9 16h4" strokeLinecap="round" />
    </svg>
  ),
  prices: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className="w-5 h-5"
    >
      <path
        d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"
        strokeLinecap="round"
      />
    </svg>
  ),
  settings: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className="w-5 h-5"
    >
      <circle cx="12" cy="12" r="3" />
      <path
        d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"
        strokeLinecap="round"
      />
    </svg>
  ),
  content: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className="w-5 h-5"
    >
      <path
        d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 2v6h6M16 13H8M16 17H8M10 9H8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  home: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className="w-5 h-5"
    >
      <path
        d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H5a1 1 0 01-1-1V9.5z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9 21V12h6v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  menu: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className="w-5 h-5"
    >
      <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
    </svg>
  ),
  chevron: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="w-4 h-4"
    >
      <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  bell: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className="w-5 h-5"
    >
      <path
        d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  trend: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="w-4 h-4"
    >
      <polyline
        points="23 6 13.5 15.5 8.5 10.5 1 18"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="17 6 23 6 23 12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  activity: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className="w-5 h-5"
    >
      <polyline
        points="22 12 18 12 15 21 9 3 6 12 2 12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  tag: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className="w-5 h-5"
    >
      <path
        d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="7" cy="7" r="1.5" fill="currentColor" />
    </svg>
  ),
  // آیکون جدید برای پیام‌ها
  messages: <Mail className="w-5 h-5" />,
};

function StatCard({ label, value, sub, icon, accent }) {
  const accents = {
    orange: "from-orange-50 to-orange-100/60 border-orange-200/60",
    blue: "from-blue-50 to-blue-100/60 border-blue-200/60",
    green: "from-emerald-50 to-emerald-100/60 border-emerald-200/60",
    purple: "from-violet-50 to-violet-100/60 border-violet-200/60",
  };
  const iconAccents = {
    orange: "bg-orange-500 text-white",
    blue: "bg-blue-500 text-white",
    green: "bg-emerald-500 text-white",
    purple: "bg-violet-500 text-white",
  };
  return (
    <div
      className={`bg-linear-to-br  ${accents[accent]} border rounded-2xl p-5 flex flex-col gap-3`}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-500">{label}</span>
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center ${iconAccents[accent]}`}
        >
          {icon}
        </div>
      </div>
      <div>
        <div className="text-2xl font-black text-slate-800 tracking-tight">
          {value}
        </div>
        {sub && (
          <div className="flex items-center gap-1 mt-1 text-emerald-600 text-xs font-semibold">
            {Icon.trend}
            {sub}
          </div>
        )}
      </div>
    </div>
  );
}

function ActivityItem({ text, time, type }) {
  const colors = {
    order: "bg-blue-100 text-blue-600",
    price: "bg-orange-100 text-orange-600",
    setting: "bg-violet-100 text-violet-600",
  };
  const icons = {
    order: Icon.orders,
    price: Icon.prices,
    setting: Icon.settings,
  };
  return (
    <div className="flex items-start gap-3 py-3 border-b border-slate-100 last:border-0">
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${colors[type]}`}
      >
        {icons[type]}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-slate-700 font-medium leading-snug">
          {text}
        </p>
        <p className="text-xs text-slate-400 mt-0.5">{time}</p>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active, onClick, collapsed }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150
        ${active ? "bg-orange-500 text-white shadow-md shadow-orange-200" : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"}
        ${collapsed ? "justify-center" : ""}
      `}
    >
      <span className="shrink-0">{icon}</span>
      {!collapsed && <span>{label}</span>}
    </button>
  );
}

export default function AdminPage() {
  const [tab, setTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  // State جدید برای مدیریت نمایش بج پیام‌ها
  const [hasCheckedMessages, setHasCheckedMessages] = useState(false);

  const router = useRouter();

  // Queries
  const orders = useQuery({
    queryKey: ["orders"],
    queryFn: () => fetch("/api/orders").then((r) => r.json()),
  });
  const prices = useQuery({
    queryKey: ["prices"],
    queryFn: () => fetch("/api/prices").then((r) => r.json()),
  });
  const notifications = useQuery({
    queryKey: ["notifications"],
    queryFn: () => fetch("/api/notifications").then((r) => r.json()),
    refetchInterval: 10000, // هر 10 ثانیه چک می‌کند
  });
  const settings = useQuery({
    queryKey: ["settings"],
    queryFn: () => fetch("/api/settings").then((r) => r.json()),
  });

  // Query برای دریافت پیام‌ها
  const contactMessages = useQuery({
    queryKey: ["contact-messages"],
    queryFn: () => fetch("/api/contact").then(r => r.json()),
    // enabled: tab === "messages" || tab === "dashboard" // برای اینکه همیشه پیام‌ها را چک کند، این شرط را بردارید یا `true` قرار دهید
    enabled: true, // همیشه فعال باشد تا تعداد پیام‌ها به‌روز باشد
    refetchInterval: 10000, // هر 10 ثانیه چک کردن پیام‌ها
  });

  // وقتی داده‌های پیام‌ها بارگیری شد یا تغییر کرد، وضعیت hasCheckedMessages را به‌روز کنید
  useEffect(() => {
    if (contactMessages.data && contactMessages.data.length > 0) {
      // اگر پیام جدیدی دریافت شد و کاربر قبلاً پیام‌ها را چک نکرده بود، وضعیت را true بگذار
      // این منطق باید دقیق‌تر باشد اگر می‌خواهید تفکیک پیام خوانده/خوانده نشده داشته باشید
      // در حال حاضر، فرض می‌کنیم هر تعداد پیام > 0 یعنی نیاز به نمایش بج است اگر کاربر در تب پیام‌ها نباشد.
      // اگر پیام‌ها را خوانده‌اید، باید این state را به false تغییر دهید.
      // برای سادگی، این useEffect فقط تعداد کلی را بررسی می‌کند.
      // اگر میخواهید پیام‌های خوانده نشده را تفکیک کنید، نیاز به API دارید که این اطلاعات را بدهد.
    }
  }, [contactMessages.data]);


  // useEffect برای مدیریت state hasCheckedMessages
  useEffect(() => {
    // وقتی کاربر به تب "messages" می‌رود، وضعیت را false کن
    if (tab === "messages") {
      setHasCheckedMessages(true); // یعنی کاربر پیام‌ها را دیده است
    }
    // اگر تب تغییر کرد و از "messages" خارج شدیم، و پیامی وجود دارد،
    // اگر کاربر پیام‌ها را قبلاً چک کرده (hasCheckedMessages === true)، بج نمایش داده نشود.
    // اگر کاربر پیام جدیدی دریافت کرده باشد (که این منطق نیاز به پیگیری دارد)، باید بج نمایش داده شود.

    // یک رویکرد ساده‌تر:
    // بج پیام‌ها فقط زمانی نمایش داده شود که:
    // 1. تب "messages" فعال نیست (tab !== "messages")
    // 2. کاربر پیام‌ها را "چک نکرده" است (hasCheckedMessages === false)
    // 3. تعداد پیام‌ها بیشتر از صفر است (contactMessages.data?.length > 0)

  }, [tab, contactMessages.data]); // وابستگی‌ها: tab و داده‌های پیام‌ها


  const unreadCount = Array.isArray(notifications.data) ? notifications.data.length : 0;
  const totalOrders = Array.isArray(orders.data) ? orders.data.length : "—";
  const totalRevenue = Array.isArray(orders.data)
    ? orders.data
        .reduce(
          (s, o) => s + (Number(o.notes?.match(/قیمت: (\d+)/)?.[1]) || 0),
          0,
        )
        .toLocaleString()
    : "—";
  const activePrices = prices.data
    ? (prices.data.windows?.length ?? 0) +
      (prices.data.vehicles?.length ?? 0) +
      (prices.data.tints?.length ?? 0)
    : "—";

  // آیتم‌های منوی ناوبری (Navigation Items)
  const navItems = [
    { key: "dashboard", label: "داشبورد", icon: Icon.activity },
    { key: "orders", label: "سفارشات", icon: Icon.orders },
    // تب پیام‌ها اضافه شد
    { key: "messages", label: "پیام‌ها", icon: Icon.messages },
    { key: "prices", label: "قیمت‌ها", icon: Icon.prices },
    { key: "content", label: "محتوای سایت", icon: Icon.content },
    { key: "settings", label: "تنظیمات", icon: Icon.settings },
  ];

  // فعالیت‌های اخیر (برای داشبورد)
  const activity = [
    { text: "سفارش جدید ثبت شد — شیشه جلو سدان", time: "۵ دقیقه پیش", type: "order" },
    { text: "قیمت شیشه عقب به‌روزرسانی شد", time: "۲۰ دقیقه پیش", type: "price" },
    { text: "سفارش #۱۰۴۲ تکمیل شد", time: "۱ ساعت پیش", type: "order" },
    { text: "تعرفه دودی ۷۰٪ اضافه شد", time: "۳ ساعت پیش", type: "price" },
    { text: "تنظیمات صفحه اصلی ذخیره شد", time: "دیروز", type: "setting" },
  ];

  return (
    <div
      className="flex h-screen bg-[#f4f4f9] overflow-hidden font-sans"
      dir="rtl"
    >
      {/* SIDEBAR */}
      <aside
        className={`shrink-0 flex flex-col bg-white border-l border-slate-200 transition-all duration-300 ease-in-out ${sidebarOpen ? "w-56" : "w-16"}`}
      >
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavItem
              key={item.key}
              icon={item.icon}
              label={item.label}
              active={tab === item.key}
              onClick={() => {
                setTab(item.key);
                // اگر روی آیتم "پیام‌ها" کلیک شود، وضعیت hasCheckedMessages را false کن
                if (item.key === "messages") {
                  setHasCheckedMessages(true); // یعنی کاربر وارد تب پیام‌ها شده
                }
              }}
              collapsed={!sidebarOpen}
            />
          ))}
        </nav>
        <div className="p-3 border-t border-slate-100">
          <button
            onClick={() => router.push("/")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors ${!sidebarOpen ? "justify-center" : ""}`}
          >
            {Icon.home}
            {sidebarOpen && <span>صفحه اصلی</span>}
          </button>
          {/* دکمه خروج */}
          <button
            onClick={() => alert("خروج از حساب کاربری")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors mt-2 ${!sidebarOpen ? "justify-center" : ""}`}
          >
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span>خروج</span>}
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}

<header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
  <div className="flex items-center gap-4">
    <button
      onClick={() => setSidebarOpen((p) => !p)}
      className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 text-slate-500 transition-colors"
    >
      {Icon.menu}
    </button>
    <div>
      <h1 className="font-black text-slate-800 text-base leading-none">
        {navItems.find((n) => n.key === tab)?.label ?? "داشبورد"}
      </h1>
      <p className="text-xs text-slate-400 mt-0.5">پنل مدیریت</p>
    </div>
  </div>

<div className="flex items-center gap-3">

  {/* بخش پیام‌ها */}
<div className="relative">
  <button
    onClick={() => {
      setTab("messages");
      setHasCheckedMessages(true); // وقتی روی آیکون پیام کلیک می‌کنید، وضعیت را true کن
    }}
    className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-white hover:bg-slate-100 text-slate-600 transition-all duration-200 shadow-sm hover:shadow-md"
  >
    <div className="relative">
      {Icon.messages}
      {/* شرط نمایش بج پیام‌ها:
        1. تب "messages" فعال نباشد (tab !== "messages")
        2. کاربر پیام‌ها را چک نکرده باشد (hasCheckedMessages === false)
        3. تعداد پیام‌ها بیشتر از صفر باشد (contactMessages.data?.length > 0)
      */}
      {tab !== "messages" && !hasCheckedMessages && (contactMessages.data?.length ?? 0) > 0 && (
        <>
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-orange-400 opacity-40 animate-ping"></span>
          <span className="absolute -top-4 -right-4 bg-linear-to-br from-orange-500 to-orange-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold shadow">
            {contactMessages.data?.length ?? 0}
          </span>
        </>
      )}
    </div>
  </button>
</div>

  {/* بخش اعلان‌ها (زنگوله) - بدون تغییر */}
  <div className="relative">
    <button
      onClick={() => setShowNotifications((p) => !p)}
      className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-white hover:bg-slate-100 text-slate-600 transition-all duration-200 shadow-sm hover:shadow-md"
    >
      <div className="relative">
        <div className={unreadCount > 0 ? "bell-ring" : ""}>
          {Icon.bell}
        </div>

        {unreadCount > 0 && (
          <>
            {/* pulse */}
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-400 opacity-40 animate-ping"></span>

            {/* badge */}
            <span
              className="absolute -top-4 -right-4 bg-linear-to-br from-red-500 to-red-600
            text-white text-[10px] w-5 h-5 flex items-center justify-center
            rounded-full font-bold shadow"
            >
              {unreadCount}
            </span>
          </>
        )}
      </div>
    </button>

    {/* Dropdown اعلان‌ها */}
    {showNotifications && (
      <div className="absolute left-0 mt-3 w-80 bg-white border rounded-2xl shadow-2xl overflow-hidden z-50 dropdown-animate">
        <div className="px-4 py-3 border-b font-bold text-sm">
          اعلان‌ها
        </div>
        <div className="max-h-80 overflow-y-auto">
          {unreadCount === 0 && (
            <div className="p-5 text-center text-slate-400 text-sm">
              اعلان جدیدی وجود ندارد
            </div>
          )}
          {notifications.data?.map((n) => (
            <div
              key={n.Id}
              className="px-4 py-3 border-b hover:bg-orange-50 cursor-pointer text-sm transition"
              onClick={async () => {
                await fetch("/api/notifications", {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.JSON.stringify({ id: n.Id }),
                });
                notifications.refetch();
                setShowNotifications(false);

                if (n.Type === "order") {
                  setTab("orders");
                  setTimeout(() => {
                    const el = document.getElementById(`order-${n.TargetId}`);
                    if (el) {
                      el.scrollIntoView({ behavior: "smooth", block: "center" });
                      el.classList.add("bg-yellow-100");
                      setTimeout(() => el.classList.remove("bg-yellow-100"), 3000);
                    }
                  }, 300);
                }
                if (n.Type === "comment") {
                  setTab("content");
                  setTimeout(() => {
                    const el = document.getElementById(`review-${n.TargetId}`);
                    if (el) {
                      el.scrollIntoView({ behavior: "smooth", block: "center" });
                      el.classList.add("bg-yellow-100");
                      setTimeout(() => el.classList.remove("bg-yellow-100"), 3000);
                    }
                  }, 300);
                }
              }}
            >
              <div className="font-semibold text-slate-700">{n.Title}</div>
              <div className="text-xs text-slate-500 mt-1">{n.Message}</div>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
</div>

</header>


        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          {/* DASHBOARD */}
          {tab === "dashboard" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-black text-slate-800">خوش آمدید 👋</h2>
                <p className="text-slate-500 text-sm mt-1">آخرین وضعیت سیستم جهان‌نما</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <StatCard label="کل سفارشات" value={totalOrders} sub="نسبت به هفته گذشته" icon={Icon.orders} accent="blue" />
                <StatCard label="درآمد کل" value={`${totalRevenue} ت`} sub="افزایش ۱۲٪" icon={Icon.prices} accent="green" />
                {/* نمایش تعداد پیام‌های جدید در داشبورد */}
                {/* این بخش باید طوری تنظیم شود که اگر hasCheckedMessages = true، نمایش داده نشود */}
                {!hasCheckedMessages && (contactMessages.data?.length ?? 0) > 0 && (
                    <StatCard label="پیام‌های جدید" value={contactMessages.data?.length ?? 0} icon={Icon.messages} accent="orange" />
                )}
                <StatCard label="تعرفه‌های فعال" value={activePrices} icon={Icon.tag} accent="purple" />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-slate-800">فعالیت‌های اخیر</h3>
                    <span className="text-xs text-orange-500 font-semibold cursor-pointer hover:underline">مشاهده همه</span>
                  </div>
                  <div>
                    {activity.map((a, i) => (
                      <ActivityItem key={i} {...a} />
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-5">
                  <h3 className="font-bold text-slate-800 mb-4">دسترسی سریع</h3>
                  <div className="space-y-2">
                    {[
                      { label: "مدیریت سفارشات", key: "orders", color: "hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200" },
                      { label: "ویرایش قیمت‌ها", key: "prices", color: "hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200" },
                      { label: "محتوای سایت", key: "content", color: "hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200" },
                      { label: "تنظیمات سایت", key: "settings", color: "hover:bg-violet-50 hover:text-violet-600 hover:border-violet-200" },
                    ].map((item) => (
                      <button
                        key={item.key}
                        onClick={() => {
                           setTab(item.key);
                           // اگر در حال خروج از تب پیام‌ها هستیم، وضعیت چک شدن را false کنیم
                           if (tab === "messages") {
                             setHasCheckedMessages(false); // اگر از تب پیام خارج می شویم، اجازه نمایش مجدد بج را بده (اگر پیام جدید باشد)
                           }
                        }}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border border-slate-200 text-slate-600 text-sm font-semibold transition-all ${item.color}`}
                      >
                        <span>{item.label}</span>
                        <span className="rotate-180">{Icon.chevron}</span>
                      </button>
                    ))}
                    <button onClick={() => router.push("/")} className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-slate-200 text-slate-600 text-sm font-semibold transition-all hover:bg-slate-50">
                      <span>رفتن به سایت</span>
                      <span className="rotate-180">{Icon.chevron}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ORDERS */}
          {tab === "orders" && (
            <OrdersTab orders={orders.data || []} isLoading={orders.isLoading} isError={orders.isError || !Array.isArray(orders.data)} />
          )}

          {/* PRICES */}
          {tab === "prices" && (
            <PricesTab initialData={prices.data} isLoading={prices.isLoading} />
          )}

          {/* CONTENT */}
          {tab === "content" && <ContentTab settings={settings.data} />}

          {/* SETTINGS */}
          {tab === "settings" && (
            <SettingsTab initialSettings={settings.data} isLoading={settings.isLoading} />
          )}

          {/* تب جدید: MESSAGES */}
          {tab === "messages" && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <h2 className="text-xl font-black text-slate-800">پیام‌های دریافتی از سایت</h2>
                  <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-bold">
                    {contactMessages.data?.length || 0} پیام
                  </span>
                </div>
                
                <div className="divide-y divide-slate-100">
                  {contactMessages.isLoading ? (
                    <div className="p-10 text-center"><div className="animate-spin inline-block w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full"></div></div>
                  ) : contactMessages.isError ? (
                     <div className="p-20 text-center text-red-500 font-medium">خطا در بارگیری پیام‌ها.</div>
                  ) : contactMessages.data?.length === 0 ? (
                    <div className="p-20 text-center text-slate-400 font-medium">هیچ پیامی یافت نشد.</div>
                  ) : (
                    contactMessages.data?.map((msg) => (
                      <div key={msg.Id} className="p-6 hover:bg-slate-50 transition-colors">
                        <div className="flex flex-wrap justify-between gap-4 mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                              <User size={20} />
                            </div>
                            <div>
                              <h3 className="font-bold text-slate-900">{msg.FullName}</h3>
                              <div className="flex items-center gap-2 text-sm text-slate-500 mt-0.5">
                                <Phone size={14} className="text-orange-500" />
                                <span dir="ltr">{msg.PhoneNumber}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-400 bg-white px-3 py-1.5 rounded-lg border border-slate-100">
                            <Calendar size={14} />
                            {new Date(msg.CreatedAt).toLocaleDateString('fa-IR')}
                          </div>
                        </div>
                        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100/50">
                          <div className="flex gap-2 text-slate-600 leading-relaxed">
                            <MessageSquare size={18} className="shrink-0 mt-1 text-slate-400" />
                            <p className="text-sm whitespace-pre-wrap">{msg.MessageBody}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
