"use client";

import { useEffect, useState } from "react";
import { Phone, MapPin, MessageCircle, Mail, Loader2, Send } from "lucide-react";

export default function ContactPage() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // States برای فرم
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    message: ""
  });
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" }); // برای نمایش پیام خطا یا موفقیت

  useEffect(() => {
    async function fetchSettings() {
      try {
        const res = await fetch("/api/settings");
        const data = await res.json();
        setSettings(data);
      } catch (err) {
        console.error("خطا در دریافت تنظیمات:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchSettings();
  }, []);

  // هندلر ارسال فرم
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus({ type: "success", message: "پیام شما با موفقیت ارسال شد. بزودی با شما تماس می‌گیریم." });
        setFormData({ fullName: "", phoneNumber: "", message: "" }); // پاک کردن فرم
      } else {
        throw new Error();
      }
    } catch (err) {
      setStatus({ type: "error", message: "متأسفانه خطایی رخ داد. لطفا دوباره تلاش کنید." });
    } finally {
      setIsSending(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-amber-500 animate-spin" />
      </div>
    );
  }

  const phone = settings?.ContactPhone || settings?.phone || "۰۹۱۳۷۹۸۱۷۸۰";
  const address = settings?.ContactAddress || settings?.address || "اصفهان - پیربکران";
  const email = settings?.ContactEmail || settings?.email || "info@tintacar.ir";
  const whatsapp = settings?.ContactWhatsapp || "989137981780";

  return (
    <main className="bg-black text-white min-h-screen">
      {/* Hero */}
      <section className="relative py-28 text-center overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.15),transparent_40%)]" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-6xl font-black mb-6">
            {settings?.contactTitle || (
              <>
                تماس با <span className="text-amber-400">جهان‌نما</span>
              </>
            )}
          </h1>
          <p className="text-zinc-400 text-lg leading-8">
            {settings?.contactSubtitle ||
              "برای رزرو وقت، دریافت مشاوره تخصصی یا استعلام قیمت همین حالا با ما در ارتباط باشید."}
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex gap-4 items-start">
              <Phone className="text-amber-400 w-6 h-6 mt-1" />
              <div>
                <h3 className="font-bold text-lg mb-1">شماره تماس</h3>
                <p className="text-zinc-400">{phone}</p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex gap-4 items-start">
              <MapPin className="text-amber-400 w-6 h-6 mt-1" />
              <div>
                <h3 className="font-bold text-lg mb-1">آدرس</h3>
                <p className="text-zinc-400">{address}</p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex gap-4 items-start">
              <MessageCircle className="text-amber-400 w-6 h-6 mt-1" />
              <div>
                <h3 className="font-bold text-lg mb-2">واتساپ</h3>
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-amber-500 hover:bg-amber-600 transition px-5 py-2 rounded-xl font-bold text-black"
                >
                  ارسال پیام مستقیم
                </a>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex gap-4 items-start">
              <Mail className="text-amber-400 w-6 h-6 mt-1" />
              <div>
                <h3 className="font-bold text-lg mb-1">ایمیل</h3>
                <p className="text-zinc-400">{email}</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
            <h2 className="text-2xl font-bold mb-6">ارسال پیام</h2>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                required
                type="text"
                placeholder="نام شما"
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-400 transition"
              />

              <input
                required
                type="tel"
                placeholder="شماره تماس"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-400 transition"
              />

              <textarea
                required
                placeholder="پیام شما"
                rows="5"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-400 transition"
              />

              {status.message && (
                <div className={`p-4 rounded-xl text-sm ${status.type === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                  {status.message}
                </div>
              )}

              <button
                disabled={isSending}
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed transition py-3 rounded-xl font-bold text-black flex items-center justify-center gap-2"
              >
                {isSending ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    ارسال پیام
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* Map */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="h-96 rounded-3xl overflow-hidden border border-white/10">
            <iframe
              src="https://maps.google.com/maps?q=Tehran&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full grayscale invert opacity-70"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
