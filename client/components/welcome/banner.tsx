"use client"

import Image from "next/image"
import { useEffect, useState } from "react"

const slides = [
  {
    id: 1,
    image: "/images/홈카페 스틱 블렌드 4종 제품 사진｜푸른 하늘 배경 로우앵글 컷.jpg",
    title: "Yuk, temukan produk favoritmu di indoSwalayan!",
    description: "Temukan berbagai kebutuhan harian dengan mudah.",
  },
  {
    id: 2,
    image: "/images/sayur.jpg",
    title: "Belanja kebutuhan harian jadi lebih mudah!",
    description: "Semua kebutuhanmu tersedia dalam satu tempat.",
  },
  {
    id: 3,
    image: "/images/buah.jpg",
    title: "Produk berkualitas, harga bersahabat!",
    description: "Nikmati pengalaman belanja yang nyaman bersama kami.",
  },
]

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isPaused])

  return (
    <section className="w-full px-4 py-8 sm:px-8 md:py-12">
      <div
        className="relative mx-auto max-w-[1300px] overflow-hidden rounded-[28px] bg-[#B8A85D] sm:rounded-[32px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Carousel Track */}
        <div
          className="flex transition-transform duration-1000 ease-in-out"
          style={{
            transform: `translateX(-${activeIndex * 100}%)`,
          }}
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="grid min-w-full grid-cols-1 items-center gap-8 p-6 pb-14 md:grid-cols-[1.5fr_1fr] md:gap-12 md:px-12 md:py-14 md:pb-16"
            >
              {/* Image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[24px]">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  priority={slide.id === 1}
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>

              {/* Text */}
              <div className="flex flex-col justify-center text-white">
                <h2 className="max-w-[460px] [font-family:var(--font-jakarta)] text-2xl leading-[1.35] font-bold tracking-tight sm:text-3xl lg:text-[36px]">
                  {slide.title}
                </h2>

                <p className="mt-3 max-w-[420px] [font-family:var(--font-poppins)] text-sm leading-relaxed text-white/85 md:text-base">
                  {slide.description}
                </p>

                {/* Yellow Accent */}
                <div className="mt-5 flex items-center gap-4">
                  <div className="h-[6px] w-full max-w-[240px] rounded-full bg-[#EEBE20]" />
                  <div className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#EEBE20]" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Indicators */}
        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 md:bottom-6">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-500 ${
                activeIndex === index
                  ? "w-8 bg-[#EEBE20]"
                  : "w-2.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
