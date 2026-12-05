
"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const initiatives = [
  {
    title: "Water Hand Pump",
    description:
      "Bringing reliable access to clean drinking water closer to communities.",
    image: "/images/water-hand-pump.jpg",
  },
  {
    title: "Solar Water Well — Thar",
    description:
      "Supporting communities in Thar with solar-powered water solutions.",
    image: "/images/solar-water-well-thar.jpg",
  },
  {
    title: "Sujawal Ration Distribution",
    description:
      "Providing essential food supplies to families in Sujawal.",
    image: "/images/sujawal-ration-distribution.jpg",
  },
  {
    title: "Ration Distribution — Hindu Community",
    description:
      "Extending food assistance through essential food provisions.",
    image: "/images/hindu-community-ration-distribution.jpg",
  },
  {
    title: "Korangi Distribution",
    description:
      "Reaching families in Korangi with essential supplies and support.",
    image: "/images/korangi-distribution.jpg",
  },
  {
    title: "Jahez Distribution — Digri",
    description:
      "Supporting families in Digri through a community initiative.",
    image: "/images/jahez-distribution-digri.jpg",
  },
];

export default function OurWorkCarouselSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = initiatives[currentIndex];

  const previousSlide = () => {
    setCurrentIndex((index) =>
      index === 0 ? initiatives.length - 1 : index - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((index) =>
      index === initiatives.length - 1 ? 0 : index + 1
    );
  };

  return (
    <section className="w-full bg-[#f5f2e9] px-8 py-12 sm:px-12 md:px-16 md:py-14 lg:px-20 xl:px-24">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-7 flex items-end justify-between gap-5">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b89a55]">
              What We Do
            </p>
            <h2
              className="text-2xl font-semibold tracking-tight text-[#073d29] sm:text-3xl"
              style={{ fontFamily: "var(--font-libre-franklin), sans-serif" }}
            >
              Our Initiatives
            </h2>
          </div>

          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous initiative"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#073d29]/25 text-[#073d29] transition hover:bg-[#073d29] hover:text-white"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next initiative"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#073d29] text-white transition hover:bg-[#b89a55]"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Image and information */}
        <div
          key={current.image}
          className="grid grid-cols-1 items-stretch gap-0 overflow-hidden sm:grid-cols-[1.15fr_0.85fr]"
        >
          <div className="relative aspect-[16/10] min-h-[230px] overflow-hidden bg-[#e5e1d7] sm:aspect-auto sm:min-h-[320px]">
            <Image
              src={current.image}
              alt={current.title}
              fill
              sizes="(max-width: 640px) 100vw, 60vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center bg-[#083b32] px-6 py-7 sm:px-8 md:px-10">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#d2b166]">
              Our Initiatives
            </p>

            <h3
              className="text-xl font-semibold leading-snug text-white sm:text-2xl"
              style={{ fontFamily: "var(--font-libre-franklin), sans-serif" }}
            >
              {current.title}
            </h3>

            <p className="mt-4 max-w-sm text-sm leading-6 text-white/85">
              {current.description}
            </p>

            <div className="mt-7 flex items-center gap-2">
              {initiatives.map((initiative, index) => (
                <button
                  key={initiative.title}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to ${initiative.title}`}
                  aria-current={currentIndex === index ? "true" : undefined}
                  className={`h-[3px] rounded-full transition-all duration-300 ${
                    currentIndex === index
                      ? "w-7 bg-[#d2b166]"
                      : "w-3 bg-white/35 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
