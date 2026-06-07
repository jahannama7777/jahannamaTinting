"use client";

import Link from "next/link";
import Image from "next/image";

export default function LogoSection() {
  return (
    <Link
      href="/"
      className="group relative flex items-center transition-transform duration-300 hover:scale-105"
    >
      <div className="absolute -inset-2 rounded-full bg-amber-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
      <Image
        src="/pic/jahannama-logo.png"
        alt="Jahan Nama"
        width={140}
        height={45}
        priority
        className="object-contain relative z-10 drop-shadow-[0_0_8px_rgba(255,191,0,0.3)]"
      />
    </Link>
  );
}
