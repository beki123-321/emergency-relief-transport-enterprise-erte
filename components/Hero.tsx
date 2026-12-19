"use client";

import {
  useEffect,
  useState,
} from "react";

type HeroContent = {
  title: string;
  subtitle: string | null;
};

type HeroImage = {
  id: number;
  image: string;
};

export default function Hero() {
  const [content, setContent] =
    useState<HeroContent | null>(
      null
    );

  const [images, setImages] =
    useState<HeroImage[]>([]);

  const [current, setCurrent] =
    useState(0);

  useEffect(() => {
    async function load() {
      const contentRes =
        await fetch(
          "/api/hero-content"
        );

      const contentData =
        await contentRes.json();

      setContent(contentData);

      const imageRes =
        await fetch(
          "/api/hero-images"
        );

      const imageData =
        await imageRes.json();

      setImages(imageData);
    }

    load();
  }, []);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval =
      setInterval(() => {
        setCurrent((prev) =>
          prev ===
          images.length - 1
            ? 0
            : prev + 1
        );
      }, 5000);

    return () =>
      clearInterval(interval);
  }, [images]);

  const currentImage =
    images[current]?.image;

  return (
    <section className="relative min-h-screen overflow-hidden pt-[110px]">

      {/* BACKGROUND IMAGE */}

      {currentImage && (
        <img
          src={currentImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition-all duration-1000"
        />
      )}

      {/* OVERLAY */}

      <div className="absolute inset-0 bg-black/30" />

      {/* CONTENT */}

      <div className="relative z-10 min-h-screen flex items-center">

        <div className="max-w-7xl mx-auto px-9 w-full">

          <div className="max-w-6xl">

            <h1 className="text-5xl md:text-5xl font-bold text-white leading-tight animate-hero-title typewriter">

              {content?.title ||
                "እንኳን ወደ ዕለት ደራሽ የዕርዳታ ትራንስፖርት ድርጅት በደህና መጡ!"}

            </h1>

            <p className="mt-6 text-3xl md:text-4xl font-bold text-blue-700 leading-10 animate-slogan">

              {content?.subtitle ||
                "መለያችን ደራሽነታችን!!"}

            </p>

           
          </div>

        </div>

      </div>

      {/* DOTS */}

      {images.length > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">

          {images.map(
            (_, index) => (
              <div
                key={index}
                className={`h-3 w-3 rounded-full ${
                  current === index
                    ? "bg-white"
                    : "bg-white/40"
                }`}
              />
            )
          )}

        </div>
      )}

    </section>
  );
}