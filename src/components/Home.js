"use client";

import React, { useState, useEffect } from "react";
import BookingSection from "@/components/sections/BookingSection";
import TeslaScrollSection from "@/components/sections/TeslaScrollSection";
import ProcessSection from "@/components/sections/ProcessSection";
import AdvantagesSection from "@/components/sections/AdvantagesSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FaqSection from "@/components/sections/FaqSection";
import HeroSection from "@/components/sections/HeroSection";
import GallerySection from "@/components/sections/GallerySection";
import MyReservation from "@/components/MyReservation";
import ReviewSection from "@/components/sections/ReviewSection";
import PromoBanner from "@/components/sections/PromoBanner";
import { useRouter } from "next/navigation";

export default function Home() {
  const [dbData, setDbData] = useState(null);
  const [settings, setSettings] = useState(null);
  const [content, setContent] = useState({
    faqs: [],
    testimonials: [],
    gallery: [],
  });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    const tryScroll = () => {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        setTimeout(() => {
          window.history.replaceState(null, "", window.location.pathname);
        }, 500);

        return true;
      }

      return false;
    };

    // اگر همان اول وجود داشت
    if (tryScroll()) return;

    // اگر هنوز لود نشده بود هر 200ms چک می‌کنیم
    const interval = setInterval(() => {
      if (tryScroll()) {
        clearInterval(interval);
      }
    }, 200);

    return () => clearInterval(interval);
  }, [dbData]);

  useEffect(() => {
    async function load() {
      const [pricesRes, settingsRes, contentRes] = await Promise.all([
        fetch("/api/prices"),
        fetch("/api/settings"),
        fetch("/api/content"),
      ]);

      setDbData(await pricesRes.json());
      setSettings(await settingsRes.json());
      const contentData = await contentRes.json();
      setContent({
        faqs: contentData.faqs || [],
        testimonials: contentData.testimonials || [],
        gallery: contentData.gallery || [],
      });
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-amber-500">
        در حال دریافت اطلاعات...
      </div>
    );
  }

  return (
    <main className="bg-white">
      <HeroSection settings={settings} />

      <PromoBanner />

      <MyReservation />
      <AdvantagesSection />
      <TeslaScrollSection />
      <ProcessSection />
      <GallerySection gallery={content.gallery} />
      {dbData && <BookingSection dbData={dbData} />}
      <TestimonialsSection testimonials={content.testimonials} />
      <ReviewSection />
      <FaqSection faqs={content.faqs} />
    </main>
  );
}
