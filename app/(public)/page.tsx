"use client";

import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import FleetShowcase from "@/components/FleetShowcase";
import Certificates from "@/components/Certificates";
import PremiumClients from "@/components/PremiumClients";
import CeoMessage from "@/components/CeoMessage";
import VisitorTracker from "@/components/VisitorTracker";
import ServiceCard from "@/components/ServiceCard";
import { useLanguage } from "@/contexts/LanguageContext";

const VALUES = [
  { icon: "✓",  key: "home_val_1" as const },
  { icon: "★",  key: "home_val_2" as const },
  { icon: "⚡", key: "home_val_3" as const },
  { icon: "💡", key: "home_val_4" as const },
  { icon: "❤️", key: "home_val_5" as const },
  { icon: "🛡️", key: "home_val_6" as const },
  { icon: "🤝", key: "home_val_7" as const },
];

const BRANCHES = [
  { img: "/uploads/branchs/adama.jpg",    nameKey: "home_adama"    as const, subKey: "home_adama_sub"    as const, badgeKey: "home_branch_badge"  as const },
  { img: "/uploads/branchs/dj.jpg",       nameKey: "home_djibouti" as const, subKey: "home_djibouti_sub" as const, badgeKey: "home_branch_badge"  as const },
];

const STATIONS = [
  { img: "/uploads/branchs/kombolcha.jpg",  nameKey: "home_kombolcha" as const, subKey: "home_kombolcha_sub" as const },
  { img: "/uploads/branchs/diredawa.jpg",   nameKey: "home_diredawa"  as const, subKey: "home_diredawa_sub"  as const },
  { img: "/uploads/branchs/yabelo.jpg",     nameKey: "home_yabello"   as const, subKey: "home_yabello_sub"   as const },
  { img: "/uploads/branchs/company2.png",   nameKey: "home_mille"     as const, subKey: "home_mille_sub"     as const },
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <VisitorTracker />
      <Hero />

      {/* ABOUT SECTION */}
      <section id="About" data-reveal className="py-20 bg-white reveal">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <span className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-wider mb-3">
                {t("home_about_badge")}
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-950 to-cyan-400 mb-6">
                <span className="block">{t("home_about_title1")}</span>
                <span className="block mt-2">{t("home_about_title2")}</span>
              </h2>
              <p className="text-lg text-gray-600 leading-8 max-w-xl">
                {t("home_about_body")}
              </p>
              <div className="mt-6 flex items-center gap-4">
                <a href="/about" className="inline-flex items-center gap-2 bg-blue-950 text-white px-5 py-3 rounded-lg shadow hover:bg-blue-700 transition">
                  {t("home_about_read_more")}
                  <span className="text-lg">→</span>
                </a>
              </div>
            </div>
            <div className="animate-fade-in flex justify-center">
              <div className="w-full max-w-md rounded-xl overflow-hidden shadow-lg bg-gradient-to-br from-slate-50 to-white p-0">
                <img src="uploads/about/about.jpg" alt="ERTE Gate" loading="lazy" className="w-full h-56 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Stats />
      <CeoMessage />

      {/* VISION / MISSION / VALUES */}
      <section className="py-24 bg-blue-50 reveal" data-reveal>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-blue-700">{t("home_mvv_title")}</h2>
            <p className="text-gray-600 mt-4 max-w-3xl mx-auto">{t("home_mvv_sub")}</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* VISION */}
            <div className="bg-white rounded-3xl p-8 border border-blue-700 shadow-xl hover:shadow-2xl transition-all duration-500">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-2xl bg-blue-50 flex items-center justify-center shadow-md">
                  <img src="/vision.png" alt="Vision" className="w-12 h-12 object-contain" />
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-3xl font-bold text-blue-700 mb-5">{t("home_vision_title")}</h3>
                <p className="text-xl text-gray-700 leading-10">{t("home_vision_body")}</p>
              </div>
            </div>

            {/* MISSION */}
            <div className="bg-white rounded-3xl p-8 border border-blue-700 shadow-xl hover:shadow-2xl transition-all duration-500">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-2xl bg-blue-50 flex items-center justify-center shadow-md">
                  <img src="/mission.png" alt="Mission" className="w-12 h-12 object-contain" />
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-3xl font-bold text-blue-700 mb-5">{t("home_mission_title")}</h3>
                <p className="text-xl text-gray-700 leading-9">{t("home_mission_body")}</p>
              </div>
            </div>

            {/* VALUES */}
            <div className="bg-white rounded-3xl p-8 border border-blue-700 shadow-xl hover:shadow-2xl transition-all duration-500 lg:col-span-2">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-2xl bg-blue-50 flex items-center justify-center shadow-md">
                  <img src="/value.png" alt="Values" className="w-12 h-12 object-contain" />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-blue-700 text-center mb-10">{t("home_values_title")}</h3>
              <div className="grid md:grid-cols-2 gap-x-16 gap-y-6">
                <div className="space-y-6">
                  {VALUES.slice(0, 4).map(({ icon, key }) => (
                    <div key={key} className="flex gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold">{icon}</span>
                      <p className="text-lg text-gray-700">{t(key)}</p>
                    </div>
                  ))}
                </div>
                <div className="space-y-6">
                  {VALUES.slice(4).map(({ icon, key }) => (
                    <div key={key} className="flex gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold">{icon}</span>
                      <p className="text-lg text-gray-700">{t(key)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceCard />
      <FleetShowcase />

      {/* LATEST NEWS BANNER */}
      <section className="bg-blue-950 text-white py-20" data-reveal>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <span className="text-blue-400 font-semibold uppercase tracking-wider">
                {t("home_news_badge")}
              </span>
              <h2 className="text-4xl font-bold mt-3">{t("home_news_title")}</h2>
              <p className="text-gray-400 mt-4 max-w-2xl">{t("home_news_body")}</p>
            </div>
            <a href="/news" className="flex items-center gap-3 text-blue-400 font-semibold hover:text-blue-300 transition">
              {t("home_news_view_all")}
              <span className="text-3xl">→</span>
            </a>
          </div>
        </div>
      </section>

      <Certificates />

      {/* BRANCHES & STATIONS */}
      <section className="py-24 bg-gradient-to-b from-slate-50 to-white reveal" data-reveal>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-5xl text-blue-600 font-bold mt-3">{t("home_branches_title")}</h2>
            <p className="text-gray-600 mt-4 max-w-3xl mx-auto">{t("home_branches_sub")}</p>
          </div>

          {/* Branch Offices */}
          <div className="max-w-3xl mx-auto mb-12">
            <div className="grid md:grid-cols-2 gap-8">
              {BRANCHES.map(({ img, nameKey, subKey, badgeKey }) => (
                <div key={nameKey} className="branch-card">
                  <div className="branch-logo"><img src={img} alt={t(nameKey)} /></div>
                  <div className="branch-content">
                    <span className="branch-badge">{t(badgeKey)}</span>
                    <h3 className="text-2xl font-bold mt-4">{t(nameKey)}</h3>
                    <p className="text-gray-500 mt-2">{t(subKey)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stations */}
          <div className="grid md:grid-cols-4 gap-8">
            {STATIONS.map(({ img, nameKey, subKey }) => (
              <div key={nameKey} className="branch-card">
                <div className="branch-logo"><img src={img} alt={t(nameKey)} /></div>
                <div className="branch-content">
                  <span className="branch-badge">{t("home_station_badge")}</span>
                  <h3 className="text-xl font-bold mt-4">{t(nameKey)}</h3>
                  <p className="text-gray-500 mt-2">{t(subKey)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PremiumClients />
    </>
  );
}
