"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowLeft, Home, Lock, Mail, Phone, User } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const onChange = (key) => (e) =>
    setForm((p) => ({ ...p, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data?.error || "خطا در ثبت‌نام");
        return;
      }

      toast.success("ثبت‌نام انجام شد. حالا وارد شوید.");
      router.push("/login");
      router.refresh();
    } catch {
      toast.error("خطا در اتصال به سرور");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-black px-4 py-10 flex items-center justify-center"
    >
      {/* بک‌گراند هماهنگ با لاگین */}
      <div className="pointer-events-none fixed inset-0 opacity-60">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(245,158,11,0.18),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_40%,rgba(255,255,255,0.06),transparent_50%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black" />
      </div>

      <section className="relative w-full max-w-md">
        <div className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_20px_80px_rgba(0,0,0,0.55)]">
          <div className="p-7 sm:p-8">
            {/* نوار بالا */}
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => router.back()}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
                aria-label="بازگشت"
                title="بازگشت"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-zinc-300 transition hover:bg-white/10 hover:text-white"
              >
                <Home className="h-4 w-4" />
                <span>صفحه اصلی</span>
              </Link>
            </div>

            {/* تیتر */}
            <div className="mt-6">
              <h1 className="text-xl sm:text-2xl font-black text-white">
                ایجاد حساب کاربری
              </h1>
              <p className="mt-1 text-sm text-zinc-400">
                برای ادامه، اطلاعات خود را وارد کنید.
              </p>
            </div>

            {/* فرم */}
            <form onSubmit={submit} className="mt-6 space-y-4">
              <label className="block">
                <span className="mb-2 block text-[11px] font-black text-zinc-400">
                  نام کامل
                </span>
                <div className="relative">
                  <User className="pointer-events-none absolute right-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={onChange("name")}
                    className="w-full rounded-2xl border border-white/10 bg-black/30 px-12 py-3.5 text-sm text-white outline-none transition focus:border-amber-500/60 focus:bg-black/40"
                    placeholder="نام و نام خانوادگی"
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-[11px] font-black text-zinc-400">
                  شماره تلفن (اختیاری)
                </span>
                <div className="relative">
                  <Phone className="pointer-events-none absolute right-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="tel"
                    dir="ltr"
                    placeholder="09xxxxxxxxx"
                    value={form.phone}
                    onChange={onChange("phone")}
                    className="w-full rounded-2xl border border-white/10 bg-black/30 px-12 py-3.5 text-sm text-white outline-none transition focus:border-amber-500/60 focus:bg-black/40 text-left"
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-[11px] font-black text-zinc-400">
                  ایمیل
                </span>
                <div className="relative">
                  <Mail className="pointer-events-none absolute right-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="email"
                    required
                    dir="ltr"
                    value={form.email}
                    onChange={onChange("email")}
                    className="w-full rounded-2xl border border-white/10 bg-black/30 px-12 py-3.5 text-sm text-white outline-none transition focus:border-amber-500/60 focus:bg-black/40 text-left"
                    placeholder="example@email.com"
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-[11px] font-black text-zinc-400">
                  رمز عبور
                </span>
                <div className="relative">
                  <Lock className="pointer-events-none absolute right-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="password"
                    required
                    dir="ltr"
                    value={form.password}
                    onChange={onChange("password")}
                    className="w-full rounded-2xl border border-white/10 bg-black/30 px-12 py-3.5 text-sm text-white outline-none transition focus:border-amber-500/60 focus:bg-black/40 text-left"
                    placeholder="********"
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-[11px] font-black text-zinc-400">
                  تکرار رمز عبور
                </span>
                <div className="relative">
                  <Lock className="pointer-events-none absolute right-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="password"
                    required
                    dir="ltr"
                    value={form.confirmPassword}
                    onChange={onChange("confirmPassword")}
                    className="w-full rounded-2xl border border-white/10 bg-black/30 px-12 py-3.5 text-sm text-white outline-none transition focus:border-amber-500/60 focus:bg-black/40 text-left"
                    placeholder="********"
                  />
                </div>
              </label>

              <button
                type="submit"
                disabled={loading}
                className={`mt-2 w-full rounded-2xl py-3.5 text-sm font-black text-black transition ${
                  loading
                    ? "bg-amber-500/70 opacity-70 cursor-not-allowed"
                    : "bg-amber-500 hover:bg-amber-400"
                }`}
              >
                {loading ? "در حال ثبت‌نام..." : "ثبت‌نام"}
              </button>
            </form>

            {/* لینک ورود */}
            <div className="mt-6 text-center text-xs text-zinc-400">
              قبلاً حساب ساخته‌اید؟{" "}
              <Link
                href="/login"
                className="font-black text-amber-500 hover:underline"
              >
                وارد شوید
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-[11px] text-zinc-500">
          با ثبت‌نام، قوانین و شرایط استفاده را می‌پذیرید.
        </p>
      </section>
    </main>
  );
}
