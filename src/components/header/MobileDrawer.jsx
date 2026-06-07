"use client";

import Link from "next/link";
import { X, Home, Info, Mail } from "lucide-react";
import Image from "next/image";

const navItems = [
  { name: "خانه", href: "/", icon: Home },
  { name: "درباره ما", href: "/about", icon: Info },
  { name: "تماس با ما", href: "/contact", icon: Mail },
];

export default function MobileDrawer({ isOpen, onClose }) {
  return (
    <>
      {/* 1. پس‌زمینه (Overlay) - برای اینکه بقیه صفحه تیره شود */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-100 bg-black/10 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* 2. بدنه اصلی منو - کاملاً مشکی و تمام قد */}
      <div
        className={`fixed right-0 top-0 z-101 h-screen w-80 bg-black p-6 shadow-2xl transform transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* هدر منو */}
        <div className="flex items-center justify-between mb-10 pb-4 border-b border-white/5">
          <Link href="/" onClick={onClose}>
            <Image
              src="/pic/jahannama-logo.png"
              alt="لوگو جهان‌نما"
              width={70}
              height={70}
              className="object-contain"
            />
          </Link>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="text-white" size={28} />
          </button>
        </div>

        {/* لیست لینک‌ها */}
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={onClose}
              className="flex items-center gap-4 px-4 py-4 text-zinc-100 hover:text-amber-500 hover:bg-white/5 rounded-xl transition-all duration-200"
            >
              <item.icon size={22} />
              <span className="text-lg font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>

        {/* دکمه پایین */}
        <div className="absolute bottom-10 left-6 right-6">
          <a
            href="/#calculator" 
            onClick={onClose}
            className="flex items-center justify-center rounded-2xl bg-amber-500 py-4 text-lg font-bold text-black shadow-lg shadow-amber-500/20 active:scale-95 transition-all"
          >
            رزرو آنلاین
          </a>
        </div>
      </div>
    </>
  );
}
