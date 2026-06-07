"use client";
import { useEffect, useState } from "react";

const STATUS_MAP = {
  approved: { label: "درخواست شما با موفقیت ثبت شد ✓", class: "bg-emerald-500/10 text-emerald-400" },
  pending:  { label: "در انتظار تایید", class: "bg-amber-500/10 text-amber-500" },
  rejected: { label: "رد شده", class: "bg-red-500/10 text-red-400" },
};
export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/user/orders")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setOrders(data);
        } else {
          setError(data.error || "خطا در دریافت سفارش‌ها");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("خطا در اتصال به سرور");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-amber-500">
        در حال بارگذاری...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black p-8" dir="rtl">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-black text-white mb-8">تاریخچه رزروهای من</h1>

        {error && (
          <div className="bg-red-500/10 text-red-400 rounded-2xl px-4 py-3 mb-6 text-sm">
            {error}
          </div>
        )}

        <div className="grid gap-4">
          {orders.map((order) => {
            const status = STATUS_MAP[order.status] || STATUS_MAP.pending;
            const price = order.notes?.match(/قیمت: (\d+)/)?.[1]
              ?.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

            return (
              <div
                key={order.id}
                className="bg-zinc-900 border border-white/10 p-6 rounded-3xl"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <div className="text-white font-bold text-lg">
                      {order.carModel || "نامشخص"}
                    </div>
                    <div className="text-zinc-400 text-sm">
                      نوع فیلم: {order.tintType || "---"}
                    </div>
                    <div className="text-zinc-400 text-sm">
                      شیشه‌ها: {order.windows || "---"}
                    </div>
                    <div className="text-zinc-500 text-xs mt-2">
                      زمان رزرو: {order.appointment || "---"}
                    </div>
                  </div>

                  <div className="text-left flex flex-col items-end gap-2">
                    <span className={`px-4 py-1 rounded-full text-xs font-black ${status.class}`}>
                      {status.label}
                    </span>
                    <div className="text-white font-black text-sm">
                      {price ? `${price} تومان` : "---"}
                    </div>
                    <div className="text-zinc-600 text-xs">
                      #{order.id}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {orders.length === 0 && !error && (
            <div className="text-zinc-500 text-center py-20">
              هنوز هیچ رزروی ثبت نکرده‌اید.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}