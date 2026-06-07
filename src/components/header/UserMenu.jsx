"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

function getInitials(nameOrEmail = "") {
  const s = String(nameOrEmail).trim();
  if (!s) return "U";
  if (s.includes("@")) return s[0].toUpperCase();
  const parts = s.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2);
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export default function UserMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  const displayName = user?.name || user?.username || user?.email || "کاربر";
  const initials = useMemo(() => getInitials(displayName), [displayName]);

  // مدیریت بستن منو با کلیک به بیرون یا زدن دکمه Escape
  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const toggleMenu = () => setOpen((prev) => !prev);
  const closeMenu = () => setOpen(false);

  const handleLogout = () => {
    closeMenu();
    if (onLogout) onLogout();
  };

  return (
    <div ref={wrapperRef} className="relative inline-block text-right">
      {/* دکمه آواتار - فقط با کلیک کار می‌کند */}
      <button
        type="button"
        onClick={toggleMenu}
        className={`inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border transition-all duration-300 ${
          open 
            ? "border-amber-500/50 bg-amber-500/20 ring-2 ring-amber-500/20" 
            : "border-white/10 bg-white/5 hover:border-amber-500/30 hover:bg-amber-500/10"
        }`}
        aria-label="منوی کاربر"
        aria-expanded={open}
      >
        {user?.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.image}
            alt={displayName}
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
        ) : (
          <span className="text-xs font-black text-zinc-100">{initials}</span>
        )}
      </button>

      {/* لیست کشویی (Dropdown) */}
      <div
        className={`absolute left-0 z-[100] mt-3 w-56 origin-top-left overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/95 shadow-2xl backdrop-blur-xl transition-all duration-200 ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100 scale-100"
            : "pointer-events-none -translate-y-2 opacity-0 scale-95"
        }`}
      >
        {/* هدر منو: نمایش اطلاعات کاربر */}
        <div className="border-b border-white/10 bg-white/5 px-4 py-3">
          <div className="truncate text-xs font-black text-white">{displayName}</div>
          {user?.email && (
            <div className="mt-1 truncate text-[10px] font-bold text-zinc-400">
              {user.email}
            </div>
          )}
        </div>

        {/* آیتم‌های منو */}
        <div className="p-2">
          <Link
            href="/account"
            onClick={closeMenu}
            className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold text-zinc-200 transition hover:bg-white/10 hover:text-amber-400"
          >
            <span>حساب کاربری</span>
          </Link>

          <Link
            href="/my-orders"
            onClick={closeMenu}
            className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold text-zinc-200 transition hover:bg-white/10 hover:text-amber-400"
          >
            <span>سفارش‌ها / رزروها</span>
          </Link>

          {user && user.role === "admin" && (
            <Link
              href="/settings"
              onClick={closeMenu}
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold text-zinc-200 transition hover:bg-white/10 hover:text-amber-400"
            >
              <span>تنظیمات سیستم</span>
            </Link>
          )}

          <div className="my-2 h-px bg-white/10" />

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-right text-xs font-black text-red-400 transition hover:bg-red-500/10"
          >
            <span>خروج از حساب</span>
          </button>
        </div>
      </div>
    </div>
  );
}
