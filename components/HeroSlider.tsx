"use client";

import {
  useEffect,
  useState,
} from "react";

type Slide = {
  id: number;
  title: string;
  subtitle: string | null;
  image: string;
};

export default function HeroSlider({
  slides,
}: {
  slides: Slide[];
}) {
  const [current, setCurrent] =
    useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer =
      setInterval(() => {
        setCurrent((prev) =>
          prev ===
          slides.length - 1
            ? 0
            : prev + 1
        );
      }, 5000);

    return () =>
      clearInterval(timer);
  }, [slides.length]);

  if (!slides.length) {
    return (
      <section className="h-screen flex items-center justify-center bg-slate-900 text-white">
        No Hero Slides Found
      </section>
    );
  }

  const slide =
    slides[current];

  return (
    <section className="relative h-screen overflow-hidden">

      <img
        src={slide.image}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 h-full flex items-center">

        <div className="max-w-7xl mx-auto px-6 text-white">

          <h1 className="text-5xl md:text-7xl font-bold max-w-4xl">
            {slide.title}
          </h1>

          {slide.subtitle && (
            <p className="mt-6 text-xl max-w-2xl">
              {slide.subtitle}
            </p>
          )}

        </div>

      </div>

      {slides.length > 1 && (
        <>
          <button
            onClick={() =>
              setCurrent(
                current === 0
                  ? slides.length - 1
                  : current - 1
              )
            }
            className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur px-4 py-2 text-white rounded-full"
          >
            ←
          </button>

          <button
            onClick={() =>
              setCurrent(
                current ===
                  slides.length - 1
                  ? 0
                  : current + 1
              )
            }
            className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur px-4 py-2 text-white rounded-full"
          >
            →
          </button>
        </>
      )}

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">

        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() =>
              setCurrent(index)
            }
            className={`w-3 h-3 rounded-full ${
              current === index
                ? "bg-white"
                : "bg-white/40"
            }`}
          />
        ))}

      </div>

    </section>
  );
}