import { Menu } from "lucide-react";

export default function MobileMenuButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5"
    >
      <Menu className="h-5 w-5 text-zinc-300" />
    </button>
  );
}
