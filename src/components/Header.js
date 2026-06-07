"use client";

import { useState } from "react";
import LogoSection from "@/components/header/LogoSection";
import DesktopNav from "@/components/header/DesktopNav";
import MobileMenuButton from "@/components/header/MobileMenuButton";
import CartButton from "@/components/header/CartButton";
import UserSection from "@/components/header/UserSection";
import DesktopCTA from "@/components/header/DesktopCTA";
import MobileDrawer from "@/components/header/MobileDrawer";
import SearchBox from "@/components/header/SearchBox"; // کامپوننت سرچ که قبلا ساختیم

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-2xl transition-all duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6">
        {/* Logo */}
        <LogoSection />

        {/* Desktop Navigation */}
        <DesktopNav />

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Search Box */}
          <SearchBox />

          {/* Mobile Menu Button */}
          <MobileMenuButton onClick={toggleMobileMenu} />

          {/* Cart Button */}
          <CartButton />

          {/* User Section */}
          <UserSection />

          {/* Desktop CTA */}
          <DesktopCTA />
        </div>
      </div>

      {/* Mobile Drawer */}
      <MobileDrawer isOpen={mobileOpen} onClose={toggleMobileMenu} />
    </header>
  );
}
