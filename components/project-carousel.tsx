"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface ProjectCarouselProps {
  images: string[];
  title: string;
}

export function ProjectCarousel({ images, title }: ProjectCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!images || images.length === 0) return null;

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  // Navigasi Keyboard untuk Modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isModalOpen) return;
      if (e.key === "Escape") setIsModalOpen(false);
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  // Mengunci scroll website saat modal terbuka
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  return (
    <>
      <div className="group relative border-gray-200 bg-white">
        
        {/* CAROUSEL NORMAL - Ditambah kursor zoom-in */}
        <div 
          className="relative aspect-video overflow-hidden bg-gray-50 cursor-zoom-in"
          onClick={() => setIsModalOpen(true)}
          title="Click to enlarge"
        >
          <div
            className="flex h-full transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {images.map((url, index) => (
              <div key={index} className="relative h-full w-full shrink-0 p-2">
                {/* PERBAIKAN: object-cover diganti jadi object-contain agar gambar utuh/fit */}
                <Image
                  src={url}
                  alt={`${title} screenshot ${index + 1}`}
                  fill
                  className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Navigasi Bawah Carousel */}
        {images.length > 1 && (
          <div className="flex items-center justify-between border-t border-gray-200 bg-white p-4 md:px-6">
            <div className="text-sm font-medium tracking-[0.2em] text-gray-500">
              {String(currentIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </div>
            <div className="flex gap-4">
              <button
                onClick={(e) => { e.stopPropagation(); prevSlide(); }}
                className="flex h-10 w-10 items-center justify-center border border-gray-200 text-gray-500 transition-colors hover:border-[#008080] hover:text-[#008080]"
                aria-label="Previous image"
              >
                ←
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); nextSlide(); }}
                className="flex h-10 w-10 items-center justify-center border border-gray-200 text-gray-500 transition-colors hover:border-[#008080] hover:text-[#008080]"
                aria-label="Next image"
              >
                →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ==================================================== */}
      {/* MODAL FULLSCREEN (LIGHTBOX) - Tetap object-contain */}
      {/* ==================================================== */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setIsModalOpen(false)}
        >
          <button
            onClick={() => setIsModalOpen(false)}
            className="absolute right-4 top-4 z-[110] flex h-12 w-12 items-center justify-center text-white/50 transition-colors hover:text-white sm:right-8 sm:top-8"
            aria-label="Close modal"
          >
            <span className="text-5xl font-light leading-none">×</span>
          </button>

          <div 
            className="relative flex h-full w-full max-w-[90vw] items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-full w-full">
              <Image
                src={images[currentIndex]}
                alt={`${title} fullscreen`}
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {images.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prevSlide(); }}
                className="absolute left-2 top-1/2 z-[110] -translate-y-1/2 flex h-14 w-14 items-center justify-center border border-white/20 bg-black/50 text-white/70 transition-all hover:border-[#008080] hover:bg-[#008080] hover:text-white sm:left-8"
              >
                ←
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); nextSlide(); }}
                className="absolute right-2 top-1/2 z-[110] -translate-y-1/2 flex h-14 w-14 items-center justify-center border border-white/20 bg-black/50 text-white/70 transition-all hover:border-[#008080] hover:bg-[#008080] hover:text-white sm:right-8"
              >
                →
              </button>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm font-medium tracking-[0.3em] text-white/50 sm:bottom-10">
                {String(currentIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}