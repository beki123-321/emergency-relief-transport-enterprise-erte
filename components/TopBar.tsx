"use client";

import { Phone, Mail, MapPin, Globe } from "lucide-react";
import { FaFacebook, FaLinkedinIn, FaTelegram, FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "@/contexts/LanguageContext";

export default function TopBar() {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <div className="hidden md:block fixed top-0 left-0 w-full z-[60] bg-gradient-to-r from-blue-950 via-blue-900 to-cyan-900 text-white">
      <div className="max-w-7xl mx-auto px-6 h-10 flex items-center justify-between">

        {/* Left */}
        <div className="flex items-center gap-8 text-sm">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <Phone size={14} />
            <span>0114390075</span>
          </div>
          <div className="flex items-center gap-2 whitespace-nowrap">
            <Mail size={14} />
            <span>info@eletderash.com</span>
          </div>
          <div className="flex items-center gap-2 whitespace-nowrap">
            <MapPin size={14} />
            <span>{t("topbar_location")}</span>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          {/* Social links */}
          <a href="https://www.facebook.com/profile.php?id=61574451135934" target="_blank" className="hover:text-cyan-300 transition">
            <FaFacebook size={15} />
          </a>
          <a href="https://t.me/ertetransport" target="_blank" className="hover:text-cyan-300 transition">
            <FaTelegram size={15} />
          </a>
          <a href="https://www.linkedin.com/groups/18862027" target="_blank" className="hover:text-cyan-300 transition">
            <FaLinkedinIn size={15} />
          </a>
          <a href="https://chat.whatsapp.com/K2Rh9ig4uQb62rEvSzdS4T" target="_blank" className="hover:text-cyan-300 transition">
            <FaWhatsapp size={15} />
          </a>

          {/* Language Toggle */}
          <div className="h-4 w-px bg-white/30 mx-1" />
          <button
            onClick={toggleLang}
            title={lang === "am" ? "Switch to English" : "ወደ አማርኛ ቀይር"}
            className="flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3 py-0.5 text-xs font-semibold hover:bg-white/20 transition"
          >
            <Globe size={13} />
            {lang === "am" ? "EN" : "አማ"}
          </button>
        </div>
      </div>
    </div>
  );
}
