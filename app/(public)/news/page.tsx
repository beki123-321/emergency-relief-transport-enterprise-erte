"use client";

import { useEffect, useState } from "react";
import NewsCard from "./NewsCard";
import { useLanguage } from "@/contexts/LanguageContext";

type NewsImage = { id: number; imageUrl: string };
type NewsItem = { id: number; title: string; description: string; createdAt: string; images: NewsImage[] };

export default function NewsPage() {
  const { t } = useLanguage();
  const [news, setNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    fetch("/api/news")
      .then((r) => r.json())
      .then(setNews)
      .catch(() => {});
  }, []);

  return (
    <main className="pt-40 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-bold mb-12 text-center amharic underline-animate show">
          {t("news_title")}
        </h1>

        <div className="space-y-8">
          {news.length === 0 && (
            <p className="text-center text-gray-500">{t("news_empty")}</p>
          )}
          {news.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </main>
  );
}
