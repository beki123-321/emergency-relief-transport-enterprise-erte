"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

type NewsImage = { id: number; imageUrl: string };
type NewsItem = { id: number; title: string; description: string; createdAt: string; images: NewsImage[] };

export default function NewsDetails() {
  const { id } = useParams<{ id: string }>();
  const { t } = useLanguage();
  const [news, setNews] = useState<NewsItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/news/${id}`)
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setNews)
      .catch(() => setNews(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <main className="pt-40 pb-24 min-h-screen" />;
  if (!news) return (
    <main className="pt-40 pb-24 min-h-screen">
      <div className="pt-40 text-center text-gray-500">{t("news_empty")}</div>
    </main>
  );

  return (
    <main className="pt-40 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        <Link href="/news" className="text-blue-700 font-semibold">
          ← {t("nav_news")}
        </Link>

        <h1 className="text-5xl font-bold mt-6">{news.title}</h1>
        <p className="text-gray-500 mt-3">{new Date(news.createdAt).toLocaleDateString()}</p>

        {news.images.length > 0 && (
          <div className="grid md:grid-cols-2 gap-4 mt-10">
            {news.images.map((img) => (
              <img key={img.id} src={img.imageUrl} alt="" className="w-full rounded-xl object-cover" />
            ))}
          </div>
        )}

        <div className="mt-10">
          <p className="whitespace-pre-line leading-8 text-lg text-gray-700">{news.description}</p>
        </div>
      </div>
    </main>
  );
}
