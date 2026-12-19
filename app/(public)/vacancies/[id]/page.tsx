"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

type Vacancy = {
  id: number;
  title: string;
  location: string;
  deadline: string;
  description: string;
  document: string | null;
  createdAt: string;
};

export default function VacancyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t } = useLanguage();
  const [vacancy, setVacancy] = useState<Vacancy | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/vacancies/${id}`)
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setVacancy)
      .catch(() => setVacancy(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <main className="pt-40 pb-24 min-h-screen" />;
  if (!vacancy) return (
    <main className="pt-40 pb-24 min-h-screen">
      <p className="text-center mt-20 text-gray-500">Not found</p>
    </main>
  );

  return (
    <main className="pt-40 pb-24 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-6">
          <Link href="/vacancies" className="inline-flex items-center gap-2 text-blue-900 font-semibold hover:text-blue-700">
            {t("vacancy_back")}
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="border-b pb-6 mb-6">
            <h1 className="text-4xl font-bold text-gray-900">{vacancy.title}</h1>
            <p className="text-gray-500 mt-3">
              {t("vacancy_posted")} {new Date(vacancy.createdAt).toLocaleDateString()}
            </p>
          </div>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">{t("vacancy_location")}</h2>
            <div className="bg-blue-50 p-5 rounded-xl">{vacancy.location}</div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">{t("vacancy_job_desc")}</h2>
            <div className="bg-gray-100 p-5 rounded-xl whitespace-pre-line">{vacancy.description}</div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">{t("vacancy_deadline2")}</h2>
            <div className="bg-red-50 p-5 rounded-xl">
              {new Date(vacancy.deadline).toLocaleDateString()}
            </div>
          </section>

          {vacancy.document && (
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-3">{t("vacancy_doc_label")}</h2>
              <a href={vacancy.document} target="_blank" rel="noopener noreferrer"
                className="inline-block bg-blue-900 text-white px-5 py-3 rounded-lg hover:bg-blue-800">
                {t("vacancy_download")}
              </a>
            </section>
          )}

          <div className="border-t pt-6">
            <a href="/contact" className="inline-block bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-600">
              {t("vacancy_apply")}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
