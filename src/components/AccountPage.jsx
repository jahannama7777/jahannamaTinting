"use client";

import React, { useEffect, useRef, useState } from "react";

export default function AccountPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;

    fetch("/api/user-info")
      .then((r) => r.json())
      .then((data) => {
        setName(data.name || "");
        setEmail(data.email || "");
        setPhone(data.phone || "");
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/user-info", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "خطا در ذخیره اطلاعات");
      setMessage("اطلاعات با موفقیت ذخیره شد.");
    } catch (error) {
      setMessage(error.message || "خطا در ذخیره اطلاعات");
    } finally {
      setSaving(false);
    }
  }

return (
    <main className="min-h-screen bg-white px-4 py-10 text-zinc-900" dir="rtl">
      <div className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm md:p-8">
        <h1 className="mb-6 text-2xl font-black text-zinc-900">حساب کاربری</h1>

        {!loaded ? (
          <div className="py-10 text-center text-sm text-amber-600">
            در حال بارگذاری...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-bold text-zinc-700">
                نام و نام خانوادگی
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-amber-500"
                placeholder="نام خود را وارد کنید"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-zinc-700">
                ایمیل
              </label>
              <input
                type="email"
                value={email}
                disabled
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-100 px-4 py-3 text-sm text-zinc-500 outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-zinc-700">
                شماره موبایل
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-amber-500"
                placeholder="09xxxxxxxxx"
              />
            </div>

            {message && (
              <div className="rounded-2xl bg-zinc-100 px-4 py-3 text-sm font-medium text-zinc-700">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-2xl bg-amber-500 px-4 py-3 text-sm font-black text-black transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "در حال ذخیره..." : "ذخیره تغییرات"}
            </button>
          </form>
        )}
      </div>
    </main>
  );}