"use client";
import { useState } from "react";

export default function BeforeAfter({ beforeImage = "/before.jpg", afterImage = "/after.jpg" }) {
  const [position, setPosition] = useState(50);

  const updatePosition = (clientX, rect) => {
    const x = clientX - rect.left;
    setPosition(Math.max(0, Math.min(100, (x / rect.width) * 100)));
  };

  return (
    <section className="bg-zinc-950 py-32 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-black text-center text-amber-500">قبل و بعد از نصب شیشه دودی</h2>
        <p className="text-center text-zinc-400 mt-6">تفاوت را با حرکت دادن اسلایدر مشاهده کنید</p>
        <div
          onMouseMove={(e) => updatePosition(e.clientX, e.currentTarget.getBoundingClientRect())}
          onTouchMove={(e) => updatePosition(e.touches[0].clientX, e.currentTarget.getBoundingClientRect())}
          className="relative mt-16 overflow-hidden rounded-3xl cursor-ew-resize select-none"
        >
          <img src={beforeImage} className="w-full h-125 object-cover" />
          <div className="absolute top-0 left-0 h-full overflow-hidden" style={{ width: `${position}%` }}>
            <img src={afterImage} className="w-full h-125 object-cover" />
          </div>
          <div className="absolute top-0 bottom-0 w-0.75 bg-amber-500" style={{ left: `${position}%` }} />
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-amber-500 border-4 border-white shadow-lg" style={{ left: `${position}%` }} />
        </div>
      </div>
    </section>
  );
}