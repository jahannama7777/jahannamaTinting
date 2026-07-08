"use client";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartButton() {
  const { totalQty, items, openBooking } = useCart();

  const handleCartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    // ✅ اگر چیزی در سبد نبود مودال باز نشود
    if (!items || items.length === 0) return;

    openBooking({
      carModel: "نامشخص",
      brand: "Llumar IRX Series",
      tintPercent: null,
      windows: items
    });
  };

  return (
    <button
      onClick={handleCartClick}
      className="group relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-all hover:border-amber-500/50 hover:bg-amber-500/10"
    >
      <ShoppingBag className="h-5 w-5 text-zinc-300 transition-transform group-hover:scale-110" />

      {totalQty > 0 && (
        <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 px-1 items-center justify-center rounded-full bg-amber-500 text-[10px] font-black text-black ring-1 ring-white/50">
          {totalQty}
        </span>
      )}
    </button>
  );
}
