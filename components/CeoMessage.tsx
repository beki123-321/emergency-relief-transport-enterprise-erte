"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const messageAm = `ዕለት ደራሽ የእርዳታ ትራንስፖርት ድርጅት በኢትዮጵያ የሰብዓዊ ድጋፍ እና የጭነት ትራንስፖርት ታሪክ ውስጥ የማይጠፋ ዘላቂ አሻራ ያሳረፈ፣ በአስተማማኝነቱና በፈጣን ደራሽነቱ የሚታወቅ አንጋፋ የመንግሥት የልማት ድርጅት ሲሆን፤ ስትራቴጂካዊ ተልዕኮውንም በሁለት አበይት ምሶሶዎች ላይ መስርቶ ይንቀሳቀሳል። በአንድ በኩል፣ በተፈጥሮም ሆነ በሰው ሰራሽ ምክንያቶች ለሚከሰቱ አደጋዎች ፈጣንና ቀልጣፋ የድንገተኛ እርዳታ ትራንስፖርት አገልግሎት ለሕብረተሰቡ በማድረስ የዜጎችን ሕይወት የመታደግ አጣዳፊ አገራዊ ኃላፊነቱን በቁርጠኝነት የሚወጣ ሲሆን፤ በሌላ በኩል ደግሞ፣ የአገሪቱን የንግድ ፍሰትና የኢኮኖሚ ቀጣይነት ለማረጋገጥ የጭነት ትራንስፖርት አቅሙን በማሳደግና አስተማማኝ የሎጂስቲክስ ሰንሰለት በመዘርጋት ለንግዱ ማኅበረሰብና ለሀገር ዕድገት የበኩሉን ከፍተኛ አስተዋጽኦ እያበረከተ ይገኛል። ከተቀመጡት ዋና ዋና ዓላማዎች በተጨማሪ ድርጅቱ ለረጅም ዓመታት ባካበተው ሰፊ ልምድ ለበርካታ የመንግሥትና መንግሥታዊ ላልሆኑ ተቋማት ደረጃውን የጠበቀ የተሽከርካሪ ጥገና አገልግሎት እየሰጠ የሚገኝ ሲሆን፣ ለዚህ ስኬቱ ደግሞ አስተማማኝ ሰላም፣ የተሟላ የተሽከርካሪዎች ስምሪት ዝግጁነት፣ የሰለጠነ የሰው ኃይል እና ዘመናዊ አሰራርን በአግባቡ መጠቀም መቻሉ ቁልፍ ምቹ ሁኔታዎችን ፈጥሮለታል።`;

const messageEn = `Elet Derash Relief Transport Organization has left an indelible mark in the history of humanitarian support and freight transport in Ethiopia. Known for its reliability and rapid-response capability, this longstanding state development enterprise operates its strategic mission on two main pillars. On one hand, it fulfills its urgent national responsibility of saving citizens' lives by delivering fast and efficient emergency relief transport services for disasters caused by both natural and man-made factors. On the other hand, it makes a significant contribution to the growth of the country by expanding its freight transport capacity and establishing a reliable logistics chain to ensure the continuity of the country's trade flow and economy. Beyond its main objectives, the organization also provides quality vehicle maintenance services to numerous government and non-governmental institutions, leveraging decades of experience, and has created key enabling conditions through stable operations, full vehicle deployment readiness, trained human resources, and modern work practices.`;

export default function CEOMessage() {
  const [expanded, setExpanded] = useState(false);
  const { lang, t } = useLanguage();

  const message = lang === "am" ? messageAm : messageEn;
  const lines = message.trim().split("\n").filter((l) => l.trim() !== "");
  const preview = lines.slice(0, 10).join("\n");

  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-blue-600 text-lg md:text-xl font-semibold uppercase tracking-[0.3em]">
            {t("ceo_name")}
          </span>
          <h2 className="text-5xl font-bold text-blue-700 mt-4">
            {t("ceo_section_title")}
          </h2>
        </div>

        <div className="grid lg:grid-cols-[1.7fr_1fr] gap-12 items-start">
          {/* Message */}
          <div className="bg-white rounded-[35px] shadow-xl p-10 border-2 border-blue-200 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-blue-700" />
            <p className="text-gray-700 text-xl leading-10 whitespace-pre-line">
              {expanded ? message : preview}
            </p>
            {lines.length > 10 && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="mt-8 flex items-center gap-2 text-blue-700 font-semibold hover:text-blue-900"
              >
                {expanded ? (
                  <>{t("ceo_read_less")}<ChevronUp size={20} /></>
                ) : (
                  <>{t("ceo_read_more")}<ChevronDown size={20} /></>
                )}
              </button>
            )}
          </div>

          {/* CEO Image */}
          <div className="flex justify-center">
            <div className="lg:sticky lg:top-32 w-full max-w-[280px]">
              <div className="bg-transparent rounded-none shadow-none p-0 border-0">
                <img
                  src="/uploads/ceo.jpg"
                  alt="CEO"
                  className="w-full h-[430px] object-cover rounded-[25px] border-0"
                />
                <div className="text-center mt-6">
                  <h4 className="text-2xl font-bold text-blue-700">{t("ceo_name")}</h4>
                  <p className="text-gray-500 mt-2 text-lg">{t("ceo_title")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
