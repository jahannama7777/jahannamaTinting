"use client";

import React, { useEffect, useState } from "react";
import { Clock, Calendar, Car, ShieldCheck } from "lucide-react";

export default function MyReservation() {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // صدا زدن API بدون نیاز به ارسال پارامتر در آدرس (سشن در بک‌اند بررسی می‌شود)
    fetch("/api/my-orders")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        setOrder(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  // اگر در حال بارگذاری است یا رزروی پیدا نشد، کامپوننت مخفی بماند
  if (loading || !order) return null;

  return (
    <div className="w-full max-w-4xl mx-auto my-12 px-4">
      <div className="relative group">
        {/* افکت درخشش پشت کارت */}
        <div className="absolute -inset-0.5 bg-linear-to-r from-amber-500 to-yellow-600 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>

        <div className="relative bg-zinc-900 border border-white/10 rounded-[2.5rem] p-8 overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold">
                <ShieldCheck size={14} />
                رزرو شما با موفقیت ثبت شده است
              </div>

              <h2 className="text-2xl font-black text-white">
                وضعیت رزرو:{" "}
                <span
                  className={
                    order.status === "approved"
                      ? "text-emerald-500"
                      : "text-amber-500"
                  }
                >
                  {order.status === "approved"
                    ? "تایید شده - کارشناسان با شما تماس می‌گیرند"
                    : "در انتظار تایید مدیریت"}
                </span>
              </h2>

              <div className="flex flex-wrap gap-6 text-zinc-400">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-zinc-600" />
                  <span className="text-sm">
                    {order.appointmentDate?.split(" - ")[0] || "نامشخص"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={18} className="text-zinc-600" />
                  <span className="text-sm">
                    {order.appointmentDate?.split(" ساعت ")[1] || "نامشخص"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Car size={18} className="text-zinc-600" />
                  <span className="text-sm font-bold text-zinc-300">
                    {order.carModel}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end justify-center gap-2">
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">
                مبلغ نهایی سفارش
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-white">
                  {order.notes
                    ?.match(/قیمت: (\d+)/)?.[1]
                    ?.replace(/\B(?=(\d{3})+(?!\d))/g, ",") || "---"}
                </span>
                <span className="text-zinc-500 text-xs font-medium">تومان</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
208