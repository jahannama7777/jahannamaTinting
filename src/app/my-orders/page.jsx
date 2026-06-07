"use client";
import dynamic from "next/dynamic";

const MyOrdersPage = dynamic(() => import("@/components/MyOrdersPage"), {
  ssr: false,
});

export default function Page() {
  return <MyOrdersPage />;
}