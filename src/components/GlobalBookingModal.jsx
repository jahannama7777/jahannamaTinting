"use client";

import { useCart } from "@/context/CartContext";
import BookingModal from "@/modal/BookingModal";

export default function GlobalBookingModal() {

  const { isModalOpen, closeBooking, items, meta } = useCart();

  if (!isModalOpen) return null;

  return (
<BookingModal
  isOpen={isModalOpen}
  onClose={closeBooking}
  carModel={meta?.carModel}
  brand={meta?.brand}
  layer={meta?.layer}
  material={meta?.material}
  tintPercent={meta?.tintPercent}
  windows={items}
  totalPrice={meta?.totalPrice}
  resetStore={meta?.resetStore}
/>

  );
}
