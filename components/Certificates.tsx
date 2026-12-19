"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "@/contexts/LanguageContext";

type Certificate = {
  id: number;
  title: string;
  image: string;
  issuedBy: string | null;
};

export default function Certificates() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    setMounted(true);

    fetch("/api/certificates")
      .then((res) => res.json())
      .then((data) => setCertificates(data));
  }, []);

  // ESC key closes modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Lock page scrolling while modal is open
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <section
      className="py-24 bg-gradient-to-b from-slate-50 to-white reveal"
      data-reveal
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold uppercase tracking-wider">
            {t("certs_badge")}
          </span>

          <h2 className="text-5xl font-bold mt-5">
            {t("certs_title")}
          </h2>

          <p className="text-gray-600 mt-5 max-w-3xl mx-auto text-lg">
            {t("certs_sub")}
          </p>
        </div>

        {/* CERTIFICATES */}
        {certificates.length === 0 ? (
          <div className="text-center text-gray-500 text-lg">
            {t("certs_empty")}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certificates.map((certificate) => (
              <div
                key={certificate.id}
                className="
                  group
                  bg-white
                  rounded-3xl
                  overflow-hidden
                  shadow-lg
                  hover:shadow-2xl
                  transition-all
                  duration-500
                  hover:-translate-y-3
                "
              >
                <div className="overflow-hidden">
                  <img
                    src={certificate.image}
                    alt={certificate.title}
                    onClick={() => setSelectedImage(certificate.image)}
                    className="
                      w-full
                      h-80
                      object-contain
                      bg-gray-100
                      cursor-pointer
                      transition-transform
                      duration-700
                      group-hover:scale-105
                    "
                  />
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-lg">
                    {certificate.title}
                  </h3>

                  {certificate.issuedBy && (
                    <p className="text-sm text-gray-500 mt-2">
                      {certificate.issuedBy}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FULLSCREEN MODAL USING PORTAL */}
      {mounted &&
        selectedImage &&
        createPortal(
          <div
            className="
              fixed
              inset-0
              z-[99999999]
              bg-black/95
              backdrop-blur-md
              flex
              items-center
              justify-center
              p-4
            "
            onClick={() => setSelectedImage(null)}
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setSelectedImage(null)}
              className="
                fixed
                top-4
                right-4
                md:top-6
                md:right-6
                z-[100000000]
                w-12
                h-12
                md:w-16
                md:h-16
                rounded-full
                bg-white
                text-black
                text-2xl
                md:text-4xl
                font-bold
                shadow-2xl
                flex
                items-center
                justify-center
                hover:scale-110
                transition
              "
              aria-label="Close"
            >
              ×
            </button>

            {/* IMAGE */}
            <div
              className="
                w-full
                h-full
                flex
                items-center
                justify-center
              "
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Certificate Preview"
                className="
                  w-auto
                  h-auto
                  max-w-[92vw]
                  max-h-[85vh]
                  object-contain
                  rounded-xl
                  shadow-2xl
                "
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}