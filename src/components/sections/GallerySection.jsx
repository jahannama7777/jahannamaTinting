"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Pagination,
  EffectCoverflow,
  Mousewheel,
} from "swiper/modules";
import { ArrowUpRight } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

export default function GallerySection({ gallery = [] }) {
  const swiperRef = useRef(null);
  const sectionRef = useRef(null);
  const cursorRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [accentColor, setAccentColor] = useState("212,175,55");
  const [fullscreen, setFullscreen] = useState(false);

  const items = gallery.length
    ? gallery
    : [
        {
          id: 1,
          url: "/images/p1.jpg",
          type: "image",
          title: "سرامیک بدنه",
          desc: "محافظت کامل رنگ خودرو",
        },
        {
          id: 2,
          url: "/videos/v1.mp4",
          type: "video",
          title: "کاور شفاف",
          desc: "ضد خط و خش خودترمیم",
        },
        {
          id: 3,
          url: "/images/p3.jpg",
          type: "image",
          title: "تینت حرفه‌ای",
          desc: "دفع حرارت تا ۹۹٪",
        },
        {
          id: 4,
          url: "/images/p4.jpg",
          type: "image",
          title: "دیتیلینگ VIP",
          desc: "احیای کامل کابین",
        },
      ];

  useEffect(() => {
    const move = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 22}px,${
          e.clientY - 22
        }px)`;
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    const onWheel = (e) => {
      if (!swiperRef.current || !sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();

      if (rect.top < window.innerHeight && rect.bottom > 0) {
        if (Math.abs(e.deltaY) > 10) {
          e.deltaY > 0
            ? swiperRef.current.slideNext()
            : swiperRef.current.slidePrev();
        }
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  const extractColor = (img) => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 40;
    canvas.height = 40;

    ctx.drawImage(img, 0, 0, 40, 40);

    const data = ctx.getImageData(0, 0, 40, 40).data;

    let r = 0,
      g = 0,
      b = 0,
      count = 0;

    for (let i = 0; i < data.length; i += 16) {
      r += data[i];
      g += data[i + 1];
      b += data[i + 2];
      count++;
    }

    r = Math.floor(r / count);
    g = Math.floor(g / count);
    b = Math.floor(b / count);

    setAccentColor(`${r},${g},${b}`);
  };

  const handleMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    card.style.transform = `
      rotateY(${x * 8}deg)
      rotateX(${-y * 8}deg)
      scale(1.02)
    `;
  };

  const resetTilt = (e) => {
    e.currentTarget.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
  };

  return (
    <section
      ref={sectionRef}
      style={{ "--accent": accentColor }}
      className="gallery-dark relative overflow-hidden bg-[#050505] py-20 md:py-30"
      id="gallerySec"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_35%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.35),transparent)] pointer-events-none" />

      <div ref={cursorRef} className="cursor-light" />

      <div className="max-w-350 mx-auto px-6">
        <h2 className="text-4xl md:text-6xl xl:text-7xl font-black text-white mb-16 md:mb-20 leading-[0.9] tracking-tight">
          پروژه‌های
          <br />
          <span className="outline-gold">برگزیده</span>
        </h2>

        <Swiper
          modules={[Autoplay, Pagination, EffectCoverflow, Mousewheel]}
          effect="coverflow"
          centeredSlides
          loop
          grabCursor
          onSwiper={(s) => (swiperRef.current = s)}
          onSlideChange={(s) => setActiveIndex(s.realIndex)}
          slidesPerView={1.15}
          speed={1400}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 180,
            modifier: 1.8,
            slideShadows: false,
          }}
          autoplay={{
            delay: 5000,
            pauseOnMouseEnter: true,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1.4 },
            768: { slidesPerView: 1.8 },
            1024: { slidesPerView: 2.2 },
            1280: { slidesPerView: 2.6 },
          }}
          className="overflow-visible!"
        >
          {items.map((item, i) => {
            const altText = item.alt || item.title || `Gallery image ${i + 1}`;

            return (
              <SwiperSlide key={item.id || i}>
                <div className={`card-wrap ${activeIndex === i ? "active" : ""}`}>
                  <div
                    className="card-dark"
                    onClick={() => setFullscreen(true)}
                    onMouseMove={handleMove}
                    onMouseLeave={resetTilt}
                  >
                    {item.type === "video" && activeIndex === i ? (
                      <video
                        src={item.url}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="media"
                      />
                    ) : (
                      <Image
                        src={item.url}
                        alt={altText}
                        fill
                        priority={i < 2}
                        sizes="(max-width:768px)90vw,(max-width:1200px)42vw,28vw"
                        onLoadingComplete={(img) => {
                          if (activeIndex === i) extractColor(img);
                        }}
                        className="media"
                      />
                    )}

                    <div className="media-overlay" />

                    <div className="glass-info">
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                      <span className="icon">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>

                    <div className="light-reflection" />
                    {activeIndex === i && <div className="progress-ring" />}
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      {fullscreen && (
        <div className="fullscreen" onClick={() => setFullscreen(false)}>
          <button className="close-btn" aria-label="بستن">
            ×
          </button>

          <div className="fullscreen-inner">
            {items[activeIndex].type === "video" ? (
              <video
                src={items[activeIndex].url}
                autoPlay
                controls
                className="full-media"
              />
            ) : (
              <Image
                src={items[activeIndex].url}
                alt={items[activeIndex].title || "fullscreen"}
                fill
                className="full-media image-full"
              />
            )}
          </div>
        </div>
      )}

      <style jsx global>{`
        .outline-gold {
          color: transparent;
          -webkit-text-stroke: 1px rgba(255, 215, 130, 0.75);
          text-shadow: 0 0 22px rgba(255, 200, 90, 0.08);
        }

        .cursor-light {
          position: fixed;
          width: 44px;
          height: 44px;
          border: 1px solid rgba(var(--accent), 0.55);
          border-radius: 999px;
          pointer-events: none;
          z-index: 9999;
          transition: transform 0.08s linear;
          box-shadow: 0 0 30px rgba(var(--accent), 0.18);
          backdrop-filter: blur(3px);
        }

        .gallery-dark .swiper {
          padding-top: 12px;
          padding-bottom: 70px;
        }

        .gallery-dark .swiper-slide {
          opacity: 0.38;
          transform: scale(0.74);
          filter: blur(1.5px);
          transition: all 0.9s ease;
        }

        .gallery-dark .swiper-slide-active {
          opacity: 1;
          transform: scale(1);
          filter: blur(0);
        }

        .card-wrap {
          display: flex;
          justify-content: center;
          perspective: 1200px;
          padding: 10px 0;
        }

        .card-dark {
          position: relative;
          width: min(100%, 320px);
          height: 420px;
          border-radius: 24px;
          overflow: hidden;
          cursor: pointer;
          transform-style: preserve-3d;
          transition: transform 0.3s ease, box-shadow 0.4s ease;
          background: #111;
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow:
            0 18px 60px rgba(0, 0, 0, 0.5),
            0 0 36px rgba(var(--accent), 0.14),
            inset 0 1px 0 rgba(255, 255, 255, 0.06);
        }

        .card-wrap.active .card-dark {
          box-shadow:
            0 28px 90px rgba(0, 0, 0, 0.62),
            0 0 48px rgba(var(--accent), 0.22),
            inset 0 1px 0 rgba(255, 255, 255, 0.08);
        }

        .media {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transform: scale(1.06);
          transition: transform 1.8s ease, filter 0.6s ease;
        }

        .card-wrap.active:hover .media {
          transform: scale(1.01);
        }

        .media-overlay {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(to top, rgba(0, 0, 0, 0.72), transparent 42%),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.04), transparent 20%);
          pointer-events: none;
        }

        .glass-info {
          position: absolute;
          right: 16px;
          left: 16px;
          bottom: 16px;
          backdrop-filter: blur(14px);
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 14px 16px;
          border-radius: 16px;
          color: white;
          opacity: 0;
          transform: translateY(14px);
          transition: 0.45s ease;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.22);
        }

        .card-wrap.active:hover .glass-info {
          opacity: 1;
          transform: translateY(0);
        }

        .glass-info h3 {
          font-size: 16px;
          font-weight: 800;
          margin-bottom: 4px;
          color: #fff;
        }

        .glass-info p {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.72);
          line-height: 1.7;
        }

        .icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          margin-top: 10px;
          border-radius: 999px;
          background: rgb(var(--accent));
          color: #111;
          box-shadow: 0 0 24px rgba(var(--accent), 0.45);
        }

        .light-reflection {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            115deg,
            transparent 25%,
            rgba(255, 255, 255, 0.18) 42%,
            rgba(255, 220, 160, 0.12) 50%,
            transparent 64%
          );
          transform: translateX(-150%);
          transition: transform 1.7s ease;
          pointer-events: none;
          mix-blend-mode: screen;
        }

        .swiper-slide-active .light-reflection {
          transform: translateX(160%);
        }

        .progress-ring {
          position: absolute;
          inset: 0;
          border-radius: 24px;
          border: 1.5px solid rgba(var(--accent), 0.55);
          box-shadow:
            inset 0 0 0 1px rgba(255, 255, 255, 0.04),
            0 0 24px rgba(var(--accent), 0.22);
          animation: ring 5s linear infinite;
          pointer-events: none;
        }

        @keyframes ring {
          0% {
            clip-path: inset(0 100% 0 0);
          }
          100% {
            clip-path: inset(0 0 0 0);
          }
        }

        .gallery-dark .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: rgba(255, 255, 255, 0.28) !important;
          opacity: 1 !important;
        }

        .gallery-dark .swiper-pagination-bullet-active {
          background: rgb(var(--accent)) !important;
          box-shadow: 0 0 14px rgba(var(--accent), 0.55);
        }

        .fullscreen {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: rgba(0, 0, 0, 0.94);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          cursor: zoom-out;
        }

        .fullscreen-inner {
          position: relative;
          width: min(92vw, 1200px);
          height: min(86vh, 760px);
        }

        .full-media {
          max-width: 100%;
          max-height: 100%;
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: 18px;
        }

        .image-full {
          object-fit: contain;
        }

        .close-btn {
          position: absolute;
          top: 20px;
          right: 24px;
          width: 46px;
          height: 46px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.06);
          color: white;
          font-size: 28px;
          line-height: 1;
          z-index: 2;
          cursor: pointer;
          backdrop-filter: blur(10px);
        }

        @media (max-width: 1024px) {
          .card-dark {
            width: min(100%, 280px);
            height: 370px;
          }
        }

        @media (max-width: 640px) {
          .card-dark {
            width: min(100%, 240px);
            height: 320px;
            border-radius: 20px;
          }

          .glass-info {
            right: 12px;
            left: 12px;
            bottom: 12px;
            padding: 12px 13px;
          }

          .progress-ring {
            border-radius: 20px;
          }
        }
      `}</style>
    </section>
  );
}
