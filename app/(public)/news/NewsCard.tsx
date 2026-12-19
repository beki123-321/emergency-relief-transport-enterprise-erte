"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

type NewsImage = { id: number; imageUrl: string };
type NewsItem = { id: number; title: string; description: string; createdAt: string; images: NewsImage[] };

export default function NewsCard({ item }: { item: NewsItem }) {
  const { t } = useLanguage();

  return (
    <div className="bg-white shadow-lg rounded-xl overflow-hidden">
      <div className="p-6 pb-0">
        <h2 className="text-3xl font-bold text-slate-900">{item.title}</h2>
        <p className="text-sm text-gray-500 mt-2">
          {new Date(item.createdAt).toLocaleDateString()}
        </p>
      </div>

      <div className="p-6">
        {item.images?.length === 1 && (
          <img src={item.images[0].imageUrl} alt="" className="w-full h-[450px] object-cover rounded-lg" />
        )}
        {item.images?.length > 1 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {item.images.map((img) => (
              <img key={img.id} src={img.imageUrl} alt="" className="h-56 w-full object-cover rounded-lg" />
            ))}
          </div>
        )}
      </div>

      <div className="px-6 pb-6">
        <p className="text-gray-700 line-clamp-3">{item.description}</p>
        <Link
          href={`/news/${item.id}`}
          className="inline-flex items-center gap-2 mt-4 font-semibold text-blue-700 hover:text-blue-900"
        >
          {t("news_read_more")}
        </Link>
      </div>
    </div>
  );
}
