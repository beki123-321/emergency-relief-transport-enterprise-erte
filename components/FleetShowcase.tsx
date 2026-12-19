"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function FleetShowcase() {
  const { t } = useLanguage();

  const fleet = [
    { nameKey: "fleet_v1" as const, quantity: "70",  capacity: "400 ኩንታል", image: "/uploads/type/t1.png" },
    { nameKey: "fleet_v2" as const, quantity: "15",  capacity: "510 ኩንታል", image: "/uploads/type/r1.png" },
    { nameKey: "fleet_v3" as const, quantity: "100", capacity: "400 ኩንታል", image: "/uploads/type/s.png" },
  ];

  return (
    <section className="py-24 bg-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          {t("fleet_title")}
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {fleet.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <img
                src={item.image}
                alt={t(item.nameKey)}
                className="w-80 h-60 object-cover"
              />
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-blue-700">
                  {t(item.nameKey)}
                </h3>
                <p className="mt-2 text-gray-600">
                  {t("fleet_capacity")}: {item.capacity}
                </p>
                <p className="mt-2 text-sm font-medium text-blue-600">
                  {t("fleet_quantity")}: {item.quantity}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
