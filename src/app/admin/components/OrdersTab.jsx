"use client";

import React, { useState } from "react";
import {
  Search,
  Phone,
  Calendar,
  Clock,
  CreditCard,
  Car,
  CheckCircle,
  XCircle,
} from "lucide-react";

const STATUS_MAP = {
  approved: {
    label: "تایید شده",
    class: "bg-emerald-50 text-emerald-600 border border-emerald-200",
  },
  pending: {
    label: "در انتظار تایید",
    class: "bg-amber-50 text-amber-600 border border-amber-200",
  },
  rejected: {
    label: "رد شده",
    class: "bg-red-50 text-red-500 border border-red-200",
  },
};

export default function OrdersTab({
  orders: initialOrders,
  isLoading,
  isError,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [overrides, setOverrides] = useState({}); // { [id]: status }
  const [loadingId, setLoadingId] = useState(null);

  const updateStatus = async (id, status) => {
    setLoadingId(id);
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      setOverrides((prev) => ({ ...prev, [id]: status }));
    } catch {
      alert("خطا در به‌روزرسانی وضعیت");
    } finally {
      setLoadingId(null);
    }
  };

  if (isLoading)
    return (
      <div className="p-10 text-center text-slate-500 animate-pulse">
        در حال بارگذاری لیست رزروها...
      </div>
    );
  if (isError)
    return (
      <div className="p-10 text-center text-rose-500 font-bold">
        خطا در دریافت اطلاعات از سرور!
      </div>
    );

  const filteredOrders = initialOrders?.filter(
    (order) =>
      order.fullName?.includes(searchTerm) || order.phone?.includes(searchTerm),
  );

  return (
    <div className="space-y-6 text-neutral-600">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200">
        <div>
          <h3 className="text-lg font-black text-slate-800">
            لیست رزروهای آنلاین
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            مدیریت نوبت‌ها و تایید واریزی‌ها
          </p>
        </div>
        <div className="relative">
          <Search
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            type="text"
            placeholder="جستجوی نام یا شماره..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pr-10 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-orange-500 w-full md:w-64 transition-all"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-bold text-slate-500">
                مشتری
              </th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500">
                خودرو و خدمات
              </th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500">
                زمان رزرو
              </th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500">
                پرداخت
              </th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500">
                وضعیت
              </th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 text-center">
                عملیات
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredOrders?.map((order) => {
              const currentStatus = overrides[order.id] ?? order.status;
              const status = STATUS_MAP[currentStatus] || STATUS_MAP.pending;
              const isUpdating = loadingId === order.id;

              return (
                <tr
                  id={`order-${order.id}`}
                  key={order.id}
                  className="hover:bg-slate-50/80 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800 text-sm">
                        {order.fullName}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                        <Phone size={12} /> {order.phone}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
                        <Car size={14} className="text-orange-500" />{" "}
                        {order.carModel}
                      </span>
                      <span className="text-[10px] text-slate-500 mt-1 leading-relaxed max-w-50">
                        {order.windows} (درصد: {order.tintType})
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-[11px] font-semibold text-slate-600 flex items-center gap-1">
                        <Calendar size={13} />{" "}
                        {order.appointment?.split(" - ")[0]}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-600 flex items-center gap-1">
                        <Clock size={13} /> {order.appointment?.split(" - ")[1]}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-black text-emerald-600">
                        {order.notes
                          ?.match(/قیمت: (\d+)/)?.[1]
                          ?.replace(/\B(?=(\d{3})+(?!\d))/g, ",") || "نامشخص"}
                        <small className="text-[10px] mr-0.5">تومان</small>
                      </span>
                      <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-1">
                        <CreditCard size={12} /> {order.notes?.split(" - ")[0]}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-black ${status.class}`}
                    >
                      {status.label}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => window.open(`tel:${order.phone}`)}
                        className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all"
                        title="تماس"
                      >
                        <Phone size={16} />
                      </button>

                      {currentStatus !== "approved" && (
                        <button
                          onClick={() => updateStatus(order.id, "approved")}
                          disabled={isUpdating}
                          className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-600 hover:text-white transition-all disabled:opacity-50"
                          title="تایید پرداخت"
                        >
                          <CheckCircle size={16} />
                        </button>
                      )}

                      {currentStatus !== "rejected" && (
                        <button
                          onClick={() => updateStatus(order.id, "rejected")}
                          disabled={isUpdating}
                          className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all disabled:opacity-50"
                          title="رد کردن"
                        >
                          <XCircle size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filteredOrders?.length === 0 && (
          <div className="p-20 text-center">
            <p className="text-slate-400 text-sm italic">هیچ رزروی پیدا نشد.</p>
          </div>
        )}
      </div>
    </div>
  );
}
