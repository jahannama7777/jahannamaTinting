"use client";
import React, { useEffect, useState } from "react";

export default function Footer() {
  const [s, setS] = useState(null);

  useEffect(() => {
    fetch("/api/settings").then(res => res.json()).then(setS);
  }, []);

  return (
    <footer className="border-t border-zinc-200 bg-zinc-950 text-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-12 md:grid-cols-4" dir="rtl">
          
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-xl font-black text-amber-500">{s?.footerTitle || "Tint a Car"}</h3>
            <p className="mt-4 text-sm font-medium leading-7 text-zinc-400">
              {s?.footerDescription}
            </p>
          </div>

          <div>
            <h4 className="font-black text-white">ارتباط با ما</h4>
            <ul className="mt-6 space-y-4 text-sm font-bold text-zinc-400">
              <li>تلفن: {s?.phone}</li>
              <li>آدرس: {s?.address}</li>
              <li>ایمیل: {s?.email}</li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-white">شبکه‌های اجتماعی</h4>
            <div className="mt-6 flex gap-4">
              {s?.instagram && <a href={s.instagram} className="h-10 w-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-amber-500 transition">IG</a>}
              {s?.telegram && <a href={s.telegram} className="h-10 w-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-amber-500 transition">TL</a>}
            </div>
          </div>

        </div>
        <div className="mt-16 border-t border-zinc-800 pt-8 text-center text-xs font-bold text-zinc-500">
          تمامی حقوق محفوظ است © ۱۴۰۳
        </div>
      </div>
    </footer>
  );
}
