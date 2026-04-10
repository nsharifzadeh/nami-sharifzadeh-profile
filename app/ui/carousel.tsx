"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

export interface CarouselSlide {
  label: string;
  headline: string;
  body: string;
  accent: string; // tailwind bg class for the decorative bar
}

export default function Carousel({ slides }: { slides: CarouselSlide[] }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const prev = useCallback(
    () => setCurrent((c) => (c - 1 + slides.length) % slides.length),
    [slides.length]
  );
  const next = useCallback(
    () => setCurrent((c) => (c + 1) % slides.length),
    [slides.length]
  );

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 4500);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.label}
            className="min-w-full px-10 sm:px-16 py-12 sm:py-16 flex flex-col gap-4"
          >
            <span className={`inline-block self-start text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full text-white ${slide.accent}`}>
              {slide.label}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 leading-snug">
              {slide.headline}
            </h2>
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">
              {slide.body}
            </p>
          </div>
        ))}
      </div>

      {/* Prev / Next */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 dark:bg-slate-900/80 border border-gray-200 dark:border-slate-600 hover:bg-white dark:hover:bg-slate-900 transition-colors shadow-sm"
      >
        <ChevronLeftIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 dark:bg-slate-900/80 border border-gray-200 dark:border-slate-600 hover:bg-white dark:hover:bg-slate-900 transition-colors shadow-sm"
      >
        <ChevronRightIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === current
                ? "bg-accent w-5"
                : "bg-gray-300 dark:bg-slate-600 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
