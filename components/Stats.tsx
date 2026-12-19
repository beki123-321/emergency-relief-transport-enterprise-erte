"use client";

import CountUp from "react-countup";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Stats() {
  const { t } = useLanguage();

  return (
    <section className="bg-blue-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="text-5xl font-bold">
              <CountUp end={177} duration={10} />+
            </h3>
            <p>{t("stats_vehicles")}</p>
          </div>
          <div>
            <h3 className="text-5xl font-bold">
              <CountUp end={30} duration={4} />+
            </h3>
            <p>{t("stats_experience")}</p>
          </div>
          <div>
            <h3 className="text-5xl font-bold">
              <CountUp end={5000} duration={4} />+
            </h3>
            <p>{t("stats_services")}</p>
          </div>
          <div>
            <h3 className="text-5xl font-bold">
              <CountUp end={100} duration={4} />+
            </h3>
            <p>{t("stats_clients")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
