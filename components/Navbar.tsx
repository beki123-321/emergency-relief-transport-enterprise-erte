"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();

  const navLinks = [
    { href: "/",             label: t("nav_home") },
    { href: "/about",        label: t("nav_about") },
    { href: "/#services",    label: t("nav_services") },
    { href: "/news",         label: t("nav_news") },
    { href: "/publications", label: t("nav_publications") },
    { href: "/vacancies",    label: t("nav_vacancies") },
    { href: "/tenders",      label: t("nav_tenders") },
    { href: "/contact",      label: t("nav_contact") },
  ];

  return (
    <nav className="fixed top-0 md:top-10 w-full z-50 bg-white text-blue-700 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full overflow-hidden bg-yellow-500">
            <img
              src="/uploads/logo/logo.jpg"
              alt="Emergency"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h1 className="text-xl lg:text-3xl font-extrabold tracking-wide">
              ዕለት ደራሽ
            </h1>
            <p className="text-xs lg:text-2xl">
              የዕርዳታ ትራንስፖርት ድርጅት
            </p>
          </div>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-2 font-semibold text-sm lg:text-base">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative px-3 py-2 rounded-full text-blue-700 transition-all duration-300 hover:bg-blue-100 hover:text-blue-900 hover:scale-105 hover:shadow-sm"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setOpen(true)}
          className="md:hidden p-2 rounded-lg hover:bg-blue-50"
        >
          <Menu size={28} />
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-72 bg-white shadow-2xl z-50 flex flex-col"
            >
              {/* HEADER */}
              <div className="flex justify-between items-center p-5 border-b">
                <h2 className="font-bold text-lg">{t("nav_menu")}</h2>
                <button
                  onClick={() => setOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded"
                >
                  <X size={22} />
                </button>
              </div>

              {/* LINKS */}
              <div className="flex flex-col p-6 gap-5 font-medium text-blue-700 flex-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* LANGUAGE TOGGLE IN MOBILE MENU */}
              <div className="p-6 border-t">
                <button
                  onClick={toggleLang}
                  className="flex items-center gap-2 w-full justify-center rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-100 transition"
                >
                  <Globe size={16} />
                  {lang === "am" ? "Switch to English" : "ወደ አማርኛ ቀይር"}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
