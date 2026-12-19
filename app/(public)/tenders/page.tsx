"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

type Tender = {
  id: number;
  title: string;
  tenderNumber: string;
  description: string;
};

export default function TendersPage() {
  const { t } = useLanguage();
  const [tenders, setTenders] = useState<Tender[]>([]);

  useEffect(() => {
    fetch("/api/tenders")
      .then((r) => r.json())
      .then((data) => setTenders(data))
      .catch(() => {});
  }, []);

  return (
    <main className="pt-40 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-5xl font-bold mb-10">{t("tenders_title")}</h1>

        <div className="space-y-6">
          {tenders.map((tender) => (
            <div key={tender.id} className="bg-white rounded-xl shadow p-6">
              <h2 className="text-2xl font-bold">{tender.title}</h2>
              <p className="text-gray-500">{t("tender_no")} {tender.tenderNumber}</p>
              <p className="mt-4 line-clamp-3">{tender.description}</p>
              <Link
                href={`/tenders/${tender.id}`}
                className="inline-block mt-4 text-blue-700 font-semibold"
              >
                {t("tender_view")}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
