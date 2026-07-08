"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { Search, X, CornerDownLeft } from "lucide-react";

export default function SearchBox({ items = [] }) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef(null);

  // بستن دراپ‌داون با کلیک به بیرون
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // فیلتر کردن نتایج
  const results = useMemo(() => {
    if (!query.trim()) return [];
    return items.filter((item) =>
      item.title.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, items]);

  // هندل کردن دکمه‌های کیبورد (فلش بالا/پایین و اینتر)
  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      setActiveIndex((prev) => (prev < results.length - 1 ? prev + 1 : prev));
    } else if (e.key === "ArrowUp") {
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : 0));
    } else if (e.key === "Enter" && activeIndex >= 0) {
      handleSelect(results[activeIndex].id);
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  const handleSelect = (id) => {
    // ابتدا بررسی می‌کنیم آیا المانی با این آیدی در صفحه فعلی وجود دارد یا خیر
    const element = document.getElementById(id);

    if (element) {
      // اگر وجود داشت، اسکرول کن
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      // اگر وجود نداشت، یعنی باید به صفحه دیگری برویم
      // بررسی می‌کنیم آیا id شامل / است یا منطق خاصی دارد
      // نکته: در searchData آیدی "about" و "contact" را بدون / تعریف کردیم
      if (id === "about") {
        window.location.href = "/about";
      } else if (id === "contact") {
        window.location.href = "/contact";
      } else if (id === "login") {
        window.location.href = "/login";
      } else if (id === "register") {
        window.location.href = "/register";
      } else {
        // برای بخش‌های دیگر صفحه اصلی که آیدی ندارند یا کار نمی‌کنند
        window.location.href = `/#${id}`;
      }
    }

    setQuery("");
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const highlightText = (text) => {
    if (!query) return text;
    const parts = text.split(new RegExp(`(${query})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={i} className="text-amber-500 font-bold">{part}</span>
      ) : (
        part
      )
    );
  };

  return (
    <div className="relative hidden lg:block w-64" ref={containerRef} onKeyDown={handleKeyDown}>
      {/* Search Input Group */}
      <div className="relative group">
        <Search className={`absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors ${isOpen ? 'text-amber-500' : 'text-zinc-500'}`} />
        
        <input
          type="text"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          placeholder="جستجو در جهان‌نما..."
          className="h-10 w-full rounded-xl border border-white/10 bg-white/5 pr-10 pl-4 text-xs text-zinc-200 placeholder:text-zinc-500 backdrop-blur-md outline-none transition-all focus:border-amber-500/40 focus:bg-white/10 focus:ring-2 focus:ring-amber-500/10"
        />

        {query && (
          <button 
            onClick={() => setQuery("")}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Results Dropdown */}
      {isOpen && query.trim() !== "" && (
        <div className="absolute top-12 left-0 right-0 z-100 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/95 shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in-95 duration-200">
          <div className="p-2 border-b border-white/5">
            <span className="text-[10px] text-zinc-500 px-2 uppercase tracking-wider">نتایج یافته شده</span>
          </div>
          
          <div className="max-h-75 overflow-y-auto custom-scrollbar">
            {results.length > 0 ? (
              results.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`w-full flex items-center justify-between px-4 py-3 text-right transition-all ${
                    activeIndex === index ? "bg-white/10" : "hover:bg-white/5"
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-sm text-zinc-200">{highlightText(item.title)}</span>
                    <span className="text-[11px] text-zinc-500">{item.desc}</span>
                  </div>
                  {activeIndex === index && (
                    <CornerDownLeft size={14} className="text-amber-500 animate-pulse" />
                  )}
                </button>
              ))
            ) : (
              <div className="px-4 py-8 text-center">
                <p className="text-xs text-zinc-500">نتیجه‌ای برای "{query}" پیدا نشد.</p>
              </div>
            )}
          </div>

          <div className="p-2 border-t border-white/5 bg-white/5 flex items-center justify-between px-3">
             <span className="text-[9px] text-zinc-600">انتخاب با فلش و اینتر</span>
             <div className="flex gap-1">
                <kbd className="px-1.5 py-0.5 rounded border border-white/10 bg-zinc-800 text-[9px] text-zinc-400">ESC</kbd>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
