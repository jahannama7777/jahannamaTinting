"use client";

import { Search } from "lucide-react";

export default function SearchBox() {
  return (
    <div className="relative hidden lg:flex items-center">
      <Search className="absolute right-3 h-4 w-4 text-zinc-400" />

      <input
        type="text"
        placeholder="جستجو..."
        className="h-9 w-44 rounded-xl border border-white/10 bg-white/5 pr-9 pl-3 text-xs text-zinc-200 placeholder:text-zinc-500 backdrop-blur-md outline-none transition-all focus:border-amber-500/50 focus:bg-white/10"
      />
    </div>
  );
}
