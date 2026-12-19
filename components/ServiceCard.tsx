"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

function ServiceCard({
  image,
  title,
  description,
}: {
  image: string;
  title: string;
  description: string;
}) {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100">
      <div className="h-52 w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-800 mb-3">{title}</h3>
        <p className={`text-gray-600 text-sm leading-relaxed transition-all duration-300 ${open ? "" : "line-clamp-3"}`}>
          {description}
        </p>
        <button
          onClick={() => setOpen(!open)}
          className="mt-4 flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800 transition"
        >
          {open ? t("services_show_less") : t("services_read_more")}
          {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const { t } = useLanguage();

  const services = [
    {
      image: "/uploads/services/1782200859401-photo_2026-06-23_10-36-53.jpg",
      title: t("svc_1_title"),
      description: t("svc_1_desc"),
    },
    {
      image: "/uploads/services/1782200879534-photo_2026-06-23_10-47-49.jpg",
      title: t("svc_2_title"),
      description: t("svc_2_desc"),
    },
    {
      image: "/uploads/services/mai.jpg",
      title: t("svc_3_title"),
      description: t("svc_3_desc"),
    },
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-5 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold mb-5">
            {t("services_badge")}
          </span>
          <h2 className="text-5xl font-bold text-blue-700">{t("services_title")}</h2>
          <p className="text-gray-600 text-lg mt-5 max-w-3xl mx-auto">{t("services_sub")}</p>
        </div>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-10">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
