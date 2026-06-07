// src/app/layout.js
// اطمینان حاصل کنید که این فایل در پوشه app قرار دارد

// وارد کردن استایل‌های سراسری
import "./globals.css";

// وارد کردن Toaster از sonner
import { Toaster } from "sonner";

// وارد کردن Provider های سفارشی
import Providers from "./providers"; // فرض می‌کنیم این فایل در src/app/providers.js است
import { CartProvider } from "@/context/CartContext.jsx"; // فرض می‌کنیم context شما در src/context/CartContext.js است

// وارد کردن کامپوننت‌های هدر و فوتر با مسیرهای صحیح
// *** مسیرها را با توجه به ساختار پروژه خودتان اصلاح کنید ***
import Header from "@/components/Header"; // مثال: اگر هدر در src/components/header/Header.jsx است
import Footer from "@/components/Footer"; // مثال: اگر فوتر در src/components/footer/Footer.jsx است
import GlobalBookingModal from "@/components/GlobalBookingModal";

// تنظیمات metadata برای SEO
export const metadata = {
  title: "شیشه دودی جهان‌نما",
  description: "رزرو آنلاین شیشه دودی خودرو",
};

// کامپوننت Root Layout
export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="flex flex-col min-h-screen bg-black text-white">
        {/* Toaster باید قبل از Providers باشد اگر از آن در جایی درون Providers استفاده می‌کنید */}
        <Toaster position="top-center" richColors />

        <Providers>
          <CartProvider>
            {/* هدر سراسری */}
            <Header />

            {/* main برای پر کردن فضا بین هدر و فوتر */}
            <main className="grow">
              {children} {/* محتوای هر صفحه */}
            </main>

            {/* مودال رزرو سراسری */}
            <GlobalBookingModal /> {/* فرض می‌کنیم این کامپوننت در src/components/GlobalBookingModal.jsx است */}

            {/* فوتر سراسری */}
            <Footer />
          </CartProvider>
        </Providers>
      </body>
    </html>
  );
}
