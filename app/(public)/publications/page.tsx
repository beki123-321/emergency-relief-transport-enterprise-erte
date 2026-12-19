"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

type PublicationFile = { id: number; fileUrl: string };
type Publication = {
  id: number;
  title: string;
  description: string;
  createdAt: string;
  files: PublicationFile[];
};

export default function PublicationsPage() {
  const { t } = useLanguage();
  const [publications, setPublications] = useState<Publication[]>([]);

  useEffect(() => {
    fetch("/api/publications")
      .then((r) => r.json())
      .then((data) => setPublications(data))
      .catch(() => {});
  }, []);

  return (
    <main className="bg-gray-50 min-h-screen">
      <section className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold">{t("pubs_title")}</h1>
          <p className="mt-3 text-blue-100">{t("pubs_sub")}</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-16 px-6">
        {publications.length === 0 && (
          <div className="bg-white rounded-lg p-10 text-center shadow">
            <h2 className="text-2xl font-semibold">{t("pubs_empty_title")}</h2>
            <p className="mt-3 text-gray-500">{t("pubs_empty_sub")}</p>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {publications.map((publication) => (
            <div key={publication.id} className="bg-white rounded-xl shadow hover:shadow-xl transition p-6">
              <div className="text-6xl">📄</div>
              <h2 className="mt-5 text-xl font-bold">{publication.title}</h2>
              <p className="mt-3 text-gray-600 line-clamp-4">{publication.description}</p>
              <p className="text-sm text-gray-400 mt-5">
                {t("pubs_published")} {new Date(publication.createdAt).toLocaleDateString()}
              </p>
              <div className="mt-6 space-y-3">
                {publication.files.map((file) => (
                  <div key={file.id} className="flex gap-4">
                    <Link href={file.fileUrl} target="_blank" className="text-blue-700 hover:underline">
                      👁 {t("pubs_view")}
                    </Link>
                    <a href={file.fileUrl} download className="text-green-700 hover:underline">
                      ⬇ {t("pubs_download")}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
