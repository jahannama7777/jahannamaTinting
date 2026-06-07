"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, Home, Lock, Mail } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const nextUrl = useMemo(() => {
    const n = searchParams?.get("next");
    return n && n.startsWith("/") ? n : "/";
  }, [searchParams]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [err, setErr] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    if (loading || googleLoading) return;

    setErr("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        const errorMessage = data?.message || "خطا در ورود";
        setErr(errorMessage);
        toast.error(errorMessage);
        return;
      }

      const role = data?.user?.role;

      toast.success("ورود موفقیت‌آمیز!");

      if (nextUrl && nextUrl !== "/") {
        window.location.href = nextUrl;
        return;
      }

      if (role === "admin") {
        window.location.href = "/admin";
      } else {
        window.location.href = "/";
      }
    } catch (error) {
      console.error("Login submission error:", error);
      setErr("خطای شبکه یا سرور");
      toast.error("خطای شبکه یا سرور");
    } finally {
      setLoading(false);
    }
  };

  const onGoogleLogin = async () => {
    if (loading || googleLoading) return;

    setErr("");
    setGoogleLoading(true);

    try {
      const res = await fetch(`/api/auth/google?next=${encodeURIComponent(nextUrl)}`, {
        method: "GET",
        credentials: "include",
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        const msg = data?.message || "ورود با گوگل در دسترس نیست";
        setErr(msg);
        toast.error(msg);
        return;
      }

      const data = await res.json().catch(() => ({}));
      const url = data?.url || data?.redirectUrl;

      if (!url) {
        const msg = "پاسخ ورود با گوگل نامعتبر است";
        setErr(msg);
        toast.error(msg);
        return;
      }

      window.location.href = url;
    } catch (error) {
      console.error("Google login error:", error);
      const msg = "خطای شبکه یا سرور در ورود با گوگل";
      setErr(msg);
      toast.error(msg);
    } finally {
      setGoogleLoading(false);
    }
  };

  const disabled = loading || googleLoading;

  return (
    <main dir="rtl" className="min-h-screen bg-black px-4 py-10 flex items-center justify-center">
      <div className="pointer-events-none fixed inset-0 opacity-60">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(245,158,11,0.18),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_40%,rgba(255,255,255,0.06),transparent_50%)]" />
        <div className="absolute inset-0 bg-linear-to-b from-black via-black/70 to-black" />
      </div>

      <section className="relative w-full max-w-md">
        <div className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_20px_80px_rgba(0,0,0,0.55)]">
          <div className="p-7 sm:p-8">

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => router.back()}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-zinc-300 hover:bg-white/10"
              >
                <Home className="h-4 w-4" />
                <span>صفحه اصلی</span>
              </Link>
            </div>

            <div className="mt-6">
              <h1 className="text-xl sm:text-2xl font-black text-white">
                ورود
              </h1>
              <p className="mt-1 text-sm text-zinc-400">
                برای ادامه وارد حساب کاربری شوید.
              </p>
            </div>

            {err && (
              <div className="mt-6 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {err}
              </div>
            )}

            <button
              type="button"
              onClick={onGoogleLogin}
              disabled={disabled}
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm font-bold text-white hover:bg-white/10 disabled:opacity-60"
            >
              {googleLoading ? "در حال اتصال به گوگل..." : "ورود با گوگل"}
            </button>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-[11px] font-bold text-zinc-500">
                یا با ایمیل و رمز عبور
              </span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <form onSubmit={onSubmit} className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-[11px] font-black text-zinc-400">
                  ایمیل
                </span>
                <div className="relative">
                  <Mail className="absolute right-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-zinc-500" />
                  <input
                    className="w-full rounded-2xl border border-white/10 bg-black/30 px-12 py-3.5 text-sm text-white outline-none"
                    placeholder="example@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    disabled={disabled}
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-[11px] font-black text-zinc-400">
                  رمز عبور
                </span>
                <div className="relative">
                  <Lock className="absolute right-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-zinc-500" />
                  <input
                    className="w-full rounded-2xl border border-white/10 bg-black/30 px-12 py-3.5 text-sm text-white outline-none"
                    placeholder="********"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    disabled={disabled}
                  />
                </div>
              </label>

              <button
                disabled={disabled}
                className="mt-2 w-full rounded-2xl bg-amber-500 py-3.5 text-sm font-black text-black hover:bg-amber-400 disabled:opacity-60"
              >
                {loading ? "در حال ورود..." : "ورود"}
              </button>
            </form>

            <div className="mt-6 text-center text-xs text-zinc-400">
              حساب کاربری ندارید؟{" "}
              <Link
                href={`/register?next=${encodeURIComponent(nextUrl)}`}
                className="font-black text-amber-500 hover:underline"
              >
                ثبت‌نام کنید
              </Link>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
