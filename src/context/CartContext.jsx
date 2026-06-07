"use client";

import { createContext, useContext, useState, useMemo } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {

  const [items, setItems] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [meta, setMeta] = useState(null); 
  // اطلاعات خودرو و درصد دودی

  // ✅ تعداد کل برای Badge
  const totalQty = useMemo(() => {
    return items.reduce((sum, i) => sum + (i.qty || 0), 0);
  }, [items]);

  // ✅ باز کردن مودال
  const openBooking = (data = {}) => {

    setMeta({
      carModel: data.carModel || "نامشخص",
      brand: data.brand || "Llumar IRX Series",
      tintPercent: data.tintPercent ?? null,
      resetStore: data.resetStore
    });

    if (data.windows) {
      setItems(data.windows);
    }

    setIsModalOpen(true);
  };

  // ✅ بستن مودال
  const closeBooking = () => {
    setIsModalOpen(false);
  };

  // ✅ پاکسازی کامل
  const clearCart = () => {
    setItems([]);
    setMeta(null);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        setItems,
        totalQty,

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
