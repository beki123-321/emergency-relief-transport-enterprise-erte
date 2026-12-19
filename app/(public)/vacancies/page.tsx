"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

type Vacancy = {
  id: number;
  title: string;
  location: string;
  deadline: string;
  description: string;
  document: string | null;
};

export default function VacanciesPage() {
  const { t } = useLanguage();
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);

  useEffect(() => {
    fetch("/api/vacancies")
      .then((r) => r.json())
      .then(setVacancies)
      .catch(() => {});
  }, []);

  return (
    <main className="pt-40 pb-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h1 className="text-5xl font-bold">{t("vacancies_title")}</h1>
          <p className="text-gray-600 mt-3">{t("vacancies_sub")}</p>
        </div>

        {vacancies.length === 0 && (
          <div className="bg-white rounded-xl shadow p-10 text-center">
            <p className="text-gray-500">{t("vacancies_empty")}</p>
          </div>
        )}

        <div className="grid gap-6">
          {vacancies.map((job) => (
            <div key={job.id} className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900">{job.title}</h2>
                  <div className="flex flex-wrap gap-3 mt-3">
                    <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                      📍 {job.location}
                    </span>
                    <span className="bg-red-100 text-red-800 text-sm px-3 py-1 rounded-full">
                      {t("vacancy_deadline")} {new Date(job.deadline).toLocaleDateString()}
                    </span>
                    {job.document && (
                      <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">
                        📄 {t("vacancy_doc")}
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 mt-4 line-clamp-3">{job.description}</p>
                </div>
                <div className="shrink-0">
                  <Link
                    href={`/vacancies/${job.id}`}
                    className="inline-block bg-blue-900 text-white px-5 py-3 rounded-lg hover:bg-blue-800"
                  >
                    {t("vacancy_view")}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
