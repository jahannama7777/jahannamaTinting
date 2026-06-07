"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { User } from "lucide-react";
import UserMenu from "@/components/header/UserMenu";

export default function UserSection() {
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  const loadSession = async () => {
    try {
      const res = await fetch(`/api/auth/session?t=${Date.now()}`, {
        method: "GET",
        cache: "no-store",
        credentials: "include",
        headers: {
          "Cache-Control": "no-cache",
          "Pragma": "no-cache",
        },
      });

      const data = await res.json();
      setUser(data?.user || null);
    } catch (error) {
      console.error("loadSession error:", error);
      setUser(null);
    } finally {
      setLoadingUser(false);
    }
  };

  useEffect(() => {
    loadSession();
  }, []);

const handleLogout = async () => {
  try {
    await fetch("/api/auth/signout", {
      method: "POST",
      credentials: "include",
    });

    // پاک کردن وضعیت فعلی
    setUser(null);
    
    // هدایت به صفحه اصلی و رفرش کامل
    window.location.href = "/"; 
  } catch (error) {
    console.error("Logout error:", error);
  }
};

  if (loadingUser) {
    return (
      <div className="h-10 w-24 animate-pulse rounded-xl bg-white/5 sm:block" />
    );
  }

  if (user) {
    return (
      <div className="flex items-center gap-3">
        {user?.role === "admin" && (
          <Link
            href="/admin"
            className="hidden rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-2 text-xs font-bold text-amber-400 hover:bg-amber-500/20 sm:block"
          >
            پنل مدیریت
          </Link>
        )}
        <UserMenu user={user} onLogout={handleLogout} />
      </div>
    );
  }

  return (
    <Link
      href="/login"
      className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-zinc-300 hover:bg-white/10"
    >
      <User className="h-4 w-4" />
      ورود
    </Link>
  );
}
