"use client";

import Link from "next/link";
import Image from "next/image";
import {
  FaFacebookF, FaInstagram, FaTwitter,
  FaLinkedinIn, FaWhatsapp, FaTelegram,
} from "react-icons/fa";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative bg-slate-950 text-white overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/20 blur-3xl rounded-full"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-600/20 blur-3xl rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-10">

        {/* NEWSLETTER */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 mb-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold">{t("footer_newsletter_title")}</h3>
            <p className="text-gray-400 mt-2">{t("footer_newsletter_sub")}</p>
          </div>
          <div className="flex w-full md:w-auto gap-3">
            <input
              type="email"
              placeholder={t("footer_email_ph")}
              className="px-4 py-3 rounded-xl bg-white/10 border border-white/10 outline-none focus:border-blue-500 w-full md:w-72"
            />
            <button className="bg-blue-600 hover:bg-blue-700 transition px-5 py-3 rounded-xl flex items-center gap-2">
              <Send size={18} />
              {t("footer_subscribe")}
            </button>
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="grid md:grid-cols-4 gap-10 border-b border-white/10 pb-12">

          {/* BRAND */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 relative rounded-xl overflow-hidden shadow-lg">
                <Image src="/uploads/logo/logo.jpg" alt="Elet Derash Logo" fill className="object-cover" />
              </div>
              <h3 className="font-bold text-xl">ERTE</h3>
            </div>
            <p className="text-gray-400 leading-relaxed">{t("footer_brand_desc")}</p>
            <div className="flex gap-4 mt-6">
              <a href="https://www.facebook.com/profile.php?id=61574451135934" className="hover:text-blue-500 transition"><FaFacebookF size={18} /></a>
              <a href="https://t.me/ertetransport" className="hover:text-pink-500 transition"><FaTelegram size={18} /></a>
              <a href="https://chat.whatsapp.com/K2Rh9ig4uQb62rEvSzdS4T" className="hover:text-sky-400 transition"><FaWhatsapp size={18} /></a>
              <a href="https://www.linkedin.com/groups/18862027" className="hover:text-blue-400 transition"><FaLinkedinIn size={18} /></a>
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="font-semibold mb-5 text-lg">{t("footer_services")}</h4>
            <ul className="space-y-3 text-gray-400">
              <li><Link href="/#services" className="hover:text-white transition">{t("footer_relief")}</Link></li>
              <li><Link href="/#services" className="hover:text-white transition">{t("footer_freight")}</Link></li>
              <li><Link href="/#services" className="hover:text-white transition">{t("footer_maintenance")}</Link></li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="font-semibold mb-5 text-lg">{t("footer_company")}</h4>
            <ul className="space-y-3 text-gray-400">
              <li><Link href="/about"        className="hover:text-white transition">{t("footer_about")}</Link></li>
              <li><Link href="/news"         className="hover:text-white transition">{t("footer_news")}</Link></li>
              <li><Link href="/vacancies"    className="hover:text-white transition">{t("footer_vacancies")}</Link></li>
              <li><Link href="/contact"      className="hover:text-white transition">{t("footer_contact")}</Link></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="font-semibold mb-5 text-lg">{t("footer_contact_title")}</h4>
            <div className="space-y-4 text-gray-400">
              <div className="flex items-center gap-2"><Phone size={18} /><span>0114390075</span></div>
              <div className="flex items-center gap-2"><Mail size={18} /><span>info@eletderash.com</span></div>
              <div className="flex items-start gap-2"><MapPin size={18} /><span>{t("footer_address")}</span></div>
            </div>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-8 text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Elet Derash. {t("footer_rights")}</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition">{t("footer_privacy")}</Link>
            <Link href="/terms"   className="hover:text-white transition">{t("footer_terms")}</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
