"use client";

import { useEffect, useState } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

type Tender = {
  id: number;
  title: string;
  tenderNumber: string;
  description: string;
  openingDate: string;
  closingDate: string;
  eligibilityCriteria: string;
  contactInformation: string;
  document: string | null;
};

export default function TenderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t } = useLanguage();
  const [tender, setTender] = useState<Tender | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/tenders/${id}`)
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then((data) => setTender(data))
      .catch(() => setTender(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <main className="pt-40 pb-24 min-h-screen" />;
  if (!tender)  return <main className="pt-40 pb-24 min-h-screen"><p className="text-center mt-20 text-gray-500">Not found</p></main>;

  return (
    <main className="pt-40 pb-24 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <Link href="/tenders" className="inline-flex items-center gap-2 mb-6 text-blue-900 font-semibold hover:underline">
          {t("tender_back")}
        </Link>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="border-b pb-6 mb-6">
            <h1 className="text-4xl font-bold text-gray-900">{tender.title}</h1>
            <p className="mt-3 text-lg text-gray-600">
              {t("tender_number")} <span className="font-semibold ml-2">{tender.tenderNumber}</span>
            </p>
          </div>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">{t("tender_desc")}</h2>
            <p className="text-gray-700 whitespace-pre-line leading-relaxed">{tender.description}</p>
          </section>

          <section className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-blue-50 p-5 rounded-xl">
              <h3 className="font-semibold text-lg mb-2">{t("tender_open")}</h3>
              <p>{new Date(tender.openingDate).toLocaleDateString()}</p>
            </div>
            <div className="bg-red-50 p-5 rounded-xl">
              <h3 className="font-semibold text-lg mb-2">{t("tender_close")}</h3>
              <p>{new Date(tender.closingDate).toLocaleDateString()}</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">{t("tender_eligibility")}</h2>
            <div className="bg-gray-100 p-5 rounded-xl whitespace-pre-line">{tender.eligibilityCriteria}</div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">{t("tender_contact")}</h2>
            <div className="bg-gray-100 p-5 rounded-xl whitespace-pre-line">{tender.contactInformation}</div>
          </section>

          <div className="flex flex-wrap gap-4 pt-4 border-t">
            {tender.document && (
              <a href={tender.document} target="_blank" rel="noopener noreferrer"
                className="bg-blue-900 text-white px-5 py-3 rounded-lg hover:bg-blue-800">
                {t("tender_download")}
              </a>
            )}
            <button onClick={() => window.print()}
              className="bg-gray-700 text-white px-5 py-3 rounded-lg hover:bg-gray-600">
              {t("tender_print")}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
