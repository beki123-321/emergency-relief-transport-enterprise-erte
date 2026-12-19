"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

type PremiumClient = {
  id: number;
  logo: string;
  category: string;
};

export default function PremiumClients() {
  const [clients, setClients] = useState<PremiumClient[]>([]);
  const { t } = useLanguage();

  useEffect(() => {
    fetch("/api/premium-clients")
      .then((res) => res.json())
      .then((data) => {
        console.log("Premium Clients:", data);
        setClients(data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const freightClients = clients.filter(
    (client) =>
      client.category?.toUpperCase() === "FREIGHT"
  );

  const maintenanceClients = clients.filter(
    (client) =>
      client.category?.toUpperCase() === "MAINTENANCE"
  );

    const renderClients = (
      items: PremiumClient[],
      direction: "left" | "right"
    ) => {
      const duplicated = [...items, ...items];

      return (
        <div className="premium-clients-wrap">
          <div
            className={
              direction === "left"
                ? "premium-clients-track-left"
                : "premium-clients-track-right"
            }
          >
            {duplicated.map((client, index) => (
              <div
                key={`${client.id}-${index}`}
                className="premium-client-item"
              >
                <div className="premium-client-logo">
                  <img
                    src={client.logo}
                    alt="Premium Client"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    };

  return (
    <>
      {/* Freight Clients */}

      <section
        className="py-20 bg-white reveal"
        data-reveal
      >
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold mb-8">
            {t("clients_freight_title")}
          </h2>

          <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
            {t("clients_freight_sub")}
          </p>

          {renderClients(freightClients, "left")}

        </div>
      </section>

      {/* Maintenance Clients */}

      <section
        className="py-20 bg-slate-50 reveal"
        data-reveal
      >
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold mb-8">
            {t("clients_maint_title")}
          </h2>

          <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
            {t("clients_maint_sub")}
          </p>

          {renderClients(maintenanceClients, "right")}

        </div>
      </section>
    </>
  );
}