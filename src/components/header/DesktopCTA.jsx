import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function DesktopCTA() {
  return (
    <a
      href="#calculator"
      className="group relative hidden overflow-hidden rounded-xl bg-amber-500 px-6 py-2.5 text-xs font-black text-black transition-all hover:pr-8 sm:flex items-center"
    >
      <span className="relative z-10">رزرو آنلاین</span>
      <ArrowLeft className="absolute right-2 h-4 w-4 opacity-0 transition-all group-hover:right-3 group-hover:opacity-100" />
    </a>
  );
}
