"use client";

import { createContext, useContext, useState, useMemo, useCallback } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [meta, setMeta] = useState(null);

  // ✅ محاسبه تعداد کل آیتم‌ها
  const totalQty = useMemo(() => {
    if (!items || items.length === 0) return 0;
    return items.reduce((sum, i) => sum + (i.qty || 0), 0);
  }, [items]);

  // ✅ محاسبه مبلغ کل (برای کنترل Badge)
  const totalAmount = useMemo(() => {
    if (!meta?.totalPrice) return 0;
    return meta.totalPrice;
  }, [meta]);

  // ✅ باز کردن مودال
  const openBooking = useCallback((data = {}) => {

    const windows = data.windows || [];
    const price = data.totalPrice ?? 0;

    // اگر قیمت صفر یا سبد خالی بود، مودال باز نشود
    if (price <= 0 || windows.length === 0) {
      setItems([]);
      setMeta(null);
      return;
    }

    setItems(windows);

    setMeta({
      carModel: data.carModel || "نامشخص",
      brand: data.brand || "Llumar IRX Series",
      layer: data.layer || null,
      material: data.material || null,
      tintPercent: data.tintPercent ?? null,
      totalPrice: price,
      resetStore: data.resetStore || false
    });

    setIsModalOpen(true);

  }, []);

  // ✅ بستن مودال
  const closeBooking = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  // ✅ پاکسازی کامل
  const clearCart = useCallback(() => {
    setItems([]);
    setMeta(null);
    setIsModalOpen(false);
  }, []);

  return (
    <CartContext.Provider
      value={{
        items,
        setItems,

        totalQty,
        totalAmount,

        isModalOpen,
        openBooking,
        closeBooking,

        meta,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
