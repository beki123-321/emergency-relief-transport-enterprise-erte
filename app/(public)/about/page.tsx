"use client";

import { useLanguage } from "@/contexts/LanguageContext";

const bodyAm = [
  `ዕለት ደራሽ የዕርዳታ ትራንስፖርት ድርጅት በኢትዮጵያ የሎጂስቲክስና የሰብአዊ ድጋፍ ታሪክ ውስጥ የማይጠፋ ዘላቂ አሻራ ያሳረፈ፣ በአስተማማኝነቱና በፈጣን ደራሽነቱ የሚታወቅ አንጋፋ የመንግሥት የልማት ድርጅት ነው። ይህ ተቋም በሕጋዊ መንገድ የተመሠረተው በመንግስት ልማት ድርጅቶች አዋጅ ቁጥር 25/1984 መሠረት በጥቅምት 20 ቀን 1990 ዓ.ም. በወጣው የሚኒስትሮች ምክር ቤት ደንብ ቁጥር 21/1997 ነበር። ድርጅቱ የተጣለበትን ሀገራዊ ሃላፊነት ይበልጥ ለማጠናከርና የአቅም ሽግግር ለማድረግ መጋቢት 12 ቀን 1995 ዓ.ም. በሚኒስትሮች ምክር ቤት ማሻሻያን ደንብ ቁጥር 85/1995 መሠረት አዲስ ማሻሻያ ተደርጎለታል።`,
  `ይህንን ግዙፍ ሀገራዊ ኃላፊነት በስኬት ለመወጣት ድርጅቱ ገና ከጅምሩ በጠንካራ የፋይናንስ መሠረት ላይ እንዲቆም ተደርጓል። ሲቋቋም የተፈቀደው ጠቅላላ ካፒታል 46,051,040.00 ብር የነበረ ሲሆን፣ ከዚህ ውስጥ 40,925,017 ብር የሚሆነው ገና ከጅምሩ በዓይነት የተከፈለ ነው። በደንብ ቁጥር 85/1995 በተደረገው ማሻሻያ መሠረት የድርጅቱ የተከፈለ ካፒታል ወደ 58,318,755.83 ብር ከፍ እንዲል ተደርጓል።`,
  `ድርጅቱ "መለያችን ደራሽነታችን!!" የሚለውን መርህ በመሰነቅ፣ "በ2020 በኢትዮጵያ ተመራጭና ተወዳዳሪ የዕርዳታና የንግድ ጭነት አገልግሎት ሰጪ ድርጅት ሆኖ መገኘት" የሚል ጽኑ ራዕይ አለው። ቀዳሚ ተልዕኮው ለሚከሰቱ ድንገተኛ አደጋዎች የዕርዳታ እህልና ቁሳቁስ ወደ ተለያዩ የአገራችን ክፍሎች ማጓጓዝ ሲሆን፣ የጭነት መኪኖቹ እንዳይቀመጡ ማንኛውንም የልማትና የንግድ ጭነቶችን ማጓጓዝም ይሠራል።`,
  `ድርጅቱ ተልዕኮውን ለማሳካት ስልታዊ ቅርንጫፎች ያሉት ሲሆን ዋና መሥሪያ ቤቱ አዲስ አበባ አቃቂ ቃሊቲ ወረዳ 07 ከሽገር ዳቦ ፋብሪካ ፊት ለፊት 27,203 ካሬ ሜትር ላይ ነው። ኮምቦልቻ 39,004 ካሬ ሜትር፣ ያቤሎ 15,000 ካሬ ሜትር ቦታ ይዞታዎች ያሉ ሲሆን፣ አዳማ ቅርንጫፍ ጽ/ቤትም ይሠራል።`,
  `ድርጅቱ በመዋቅር የተፈቀደ 707 የሰው ኃይል እንዲኖረው ሆኖ ተደራጅቶ፣ በአሁኑ ወቅት 429 (352 ወንድ እና 77 ሴት) ሠራተኞችን ይዞ ታሪካዊ ተልዕኮውን ይወጣል።`,
];

const bodyEn = [
  `Elet Derash Relief Transport Organization has left an indelible mark in the history of logistics and humanitarian support in Ethiopia. Known for its reliability and rapid response, this longstanding state development enterprise was legally established under Council of Ministers Regulation No. 21/1997, issued on Tikimt 20, 1990 E.C., pursuant to Public Enterprise Proclamation No. 25/1984. A further amendment was made under Regulation No. 85/1995 to strengthen its national mandate.`,
  `To fulfil this immense national responsibility, the organization was built on a strong financial foundation from the outset. Its initial authorized capital was ETB 46,051,040, of which ETB 40,925,017 was paid in kind from day one. Following the amendment under Regulation No. 85/1995, the paid-up capital was raised to ETB 58,318,755.83.`,
  `Guided by its motto "Our Identity is Being There!", the organization holds a firm vision: "To be the preferred and competitive relief and commercial freight service provider in Ethiopia by 2020." Its primary mission is transporting relief food and supplies to disaster-affected areas, while also carrying development and commercial freight to keep its fleet productive.`,
  `To fulfil its mission, the organization operates from strategic locations. Headquarters: Addis Ababa, Akaki Kality Woreda 07 (27,203 sqm). Key stations: Kombolcha (39,004 sqm), Yabello (15,000 sqm), and a branch office in Adama, ensuring fast response in any direction.`,
  `The organization is structured for 707 employees and currently employs 429 (352 male and 77 female) staff, faithfully carrying out its historic national mission.`,
];

export default function AboutPage() {
  const { lang } = useLanguage();
  const body = lang === "am" ? bodyAm : bodyEn;
  const title = lang === "am"
    ? "ዕለት ደራሽ የእርዳታ ትራንስፖርት ድርጅት"
    : "Elet Derash Relief Transport Organization";

  return (
    <main className="pt-40 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-950 to-cyan-400 mb-6">
          {title}
        </h2>
        {body.map((para, i) => (
          <p key={i} className="mt-8 text-lg leading-8 text-gray-700">{para}</p>
        ))}
      </div>
    </main>
  );
}
