import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import FleetShowcase from "@/components/FleetShowcase";
import Certificates from "@/components/Certificates";
import PremiumClients from "@/components/PremiumClients";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <Hero />
      

      {/* ERTE OVERVIEW */}
      <section
       id="About"
       data-reveal
       className="py-20 bg-white reveal">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">

            {/* Text */}
            <div className="animate-slide-up">
              <span className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-wider mb-3">
                About ERTE
              </span>

              <h2 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-950 to-cyan-400 mb-6">
                ዕለት ደራሽ የእርዳታ ትራንስፖርት ድርጅት 
              </h2>

              <p className="text-lg text-gray-600 leading-8 max-w-xl">
                ዕለት ደራሽ የእርዳታ ትራንስፖርት ድርጅት በኢትዮጵያ የሎጂስቲክስና የሰብአዊ ድጋፍ ታሪክ ውስጥ የማይጠፋ 
                ዘላቂ አሻራ ያሳረፈ፣ በአስተማማኝነቱና በፈጣን ደራሽነቱ የሚታወቅ አንጋፋ የመንግሥት የልማት ድርጅት ነው።
                 ይህ ተቋም በሕጋዊ መንገድ የተመሠረተው በመንግስት ልማት ድርጅቶች አዋጅ ቁጥር 25/1984 መሠረት 
                 በጥቅምት 20 ቀን 1990 ዓ.ም. በወጣው የሚኒስትሮች ምክር ቤት ደንብ ቁጥር 21/1997 ነበር። ድርጅቱ የተጣለበትን ሀገራዊ ሃላፊነት ይበልጥ ለማጠናከርና የአቅም ሽግግር ለማድረግ መጋቢት 12 ቀን 1995 ዓ.ም. በሚኒስትሮች ምክር ቤት ማሻሻያን ደንብ ቁጥር
                  85/1995 መሠረት አዲስ ማሻሻያ ተደርጎለታል። ከተመሠረተበት ጊዜ ጀምሮ በመንግሥት በሚሰየም የበላይ ተቆጣጣሪ ባለሥልጣን እየተመራ ለሀገር ዋስትና እንዲሰጥ ልተወሰነ ጊዜ እንዲቆይ ተደርጎ በጽኑ መሠረት ላይ ተገነባ።
       
              </p>

              <div className="mt-6 flex items-center gap-4">
                <a href="/about" className="inline-flex items-center gap-2 bg-blue-950 text-white px-5 py-3 rounded-lg shadow hover:bg-blue-700 transition">
                  ተጨማሪ ያንብቡ
                  <span className="text-lg">→</span>
                </a>

                
              </div>
            </div>

            {/* Illustration (real image) */}
            <div className="animate-fade-in flex justify-center">
              <div className="w-full max-w-md rounded-xl overflow-hidden shadow-lg bg-gradient-to-br from-slate-50 to-white p-0">
                <img src="uploads/about/about.jpg" alt="ERTE Gate" loading="lazy" className="w-full h-56 object-cover" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <Stats />

      {/* MISSION & VISION - professional cards */}
     <section
  className="py-24 bg-gradient-to-b from-slate-50 to-white reveal"
  data-reveal
>
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-16">
      <h2 className="text-5xl font-bold text-blue-700">
        የድርጅቱ ራዕይ ፣ ተልዕኮ እና እሴቶች
      </h2>

      <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
        የድርጅታችን ራዕይ፣ ተልዕኮ እና እሴቶች ለዘላቂ እድገትና
        ለላቀ አገልግሎት መሠረት ናቸው።
      </p>
    </div>

    <div className="grid lg:grid-cols-3 gap-10">

      {/* VISION */}
      <div
        className="card-pro relative p-8 pt-16 overflow-visible reveal"
        data-reveal
      >
        <div className="absolute -top-8 -left-6 z-20 animate-float">
          <img
            src="/vision.png"
            alt="Vision"
            className="w-30 h-30 object-contain drop-shadow-2xl"
          />
        </div>

        <div className="text-center">

        <h3 className="text-3xl font-bold text-blue-700 mb-5">
          ራዕይ
        </h3>

        <p className=" text-2xl text-gray-700 leading-8">
          “በ2020 በኢትዮጵያ ተመራጭና
          ተወዳዳሪ የዕርዳታና
          የንግድ ጭነት አገልግሎት
          ሰጪ ድርጅት ሆኖ
          መገኘት”
        </p>
        </div>
      </div>

      {/* MISSION */}
      <div
        className="card-pro relative p-8 pt-16 overflow-visible reveal"
        data-reveal
      >
        <div
          className="absolute -top-8 -left-6 z-20 animate-float"
          style={{ animationDelay: "0.5s" }}
        >
          <img
            src="/mission.png"
            alt="Mission"
            className="w-30 h-30 object-contain drop-shadow-2xl"
          />
        </div>

        <div className="text-center">

        <h3 className="text-3xl font-bold text-blue-700 mb-5">
          ተልዕኮ
        </h3>

        <p className=" text-2xl text-gray-700 leading-8">
          የዕርዳታ ትራንስፖርት አገልግሎት
          መስጠት፤ ማንኛውንም
          የንግድና የልማት ጭነት
          አገልግሎት መስጠት፤
          የተሽከርካሪ ጥገና
          አገልግሎት መስጠት፣
          ዓላማዎቹን ከግብ
          ለማድረስ የሚያግዙ
          ሌሎች ተዛማጅ የገቢ
          ማስገኛ ሥራዎችን
          ማከናወን።
        </p>
        </div>
      </div>

      {/* VALUES */}
      <div
        className="card-pro relative p-8 pt-16 overflow-visible reveal"
        data-reveal
       >
        <div
          className="absolute -top-8 -left-6 z-20 animate-float"
          style={{ animationDelay: "1s" }}
        >
          <img
            src="/value.png"
            alt="Value"
            className="w-30 h-30 object-contain drop-shadow-2xl"
          />
        </div>

        <div className="text-center">

        <h3 className="text-3xl font-bold text-blue-700 mb-8 ">
          እሴት
        </h3>

        <ul className="mx-auto max-w-2xl space-y-4 text-left text-2xl text-gray-700 leading-9">
          <li className="flex items-start gap-4">
            <span className="mt-1 inline-flex h-6 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold">✓</span>
            ለሰብዓዊነት ቅድሚያ እንሰጣለን።
          </li>
          <li className="flex items-start gap-4">
            <span className="mt-1 inline-flex h-6 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold">★</span>
            የድርጅቱን መልካም ስምና ዝናን ጠብቀን እናቆያለን።
          </li>
          <li className="flex items-start gap-4">
            <span className="mt-1 inline-flex h-6 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold">⚡</span>
            ፈጣንና ቀልጣፋ አገልግሎት እንሰጣለን።
          </li>
          <li className="flex items-start gap-4">
            <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold">💡</span>
            ሀብትን በቁጠባ በመጠቀም ለወጪ ቅነሳ ልዩ ትኩረት እንሰጣለን።
          </li>
          <li className="flex items-start gap-4">
            <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold">❤️</span>
            የውጤታማነታችን መለኪያ የደንበኞቻችን እርካታ ነው።
          </li>
          <li className="flex items-start gap-4">
            <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold">🛡️</span>
            የሠራተኞቻችንን ጤንነት ከበሽታ መከላከል የሥራችን አካል ነው።
          </li>
          <li className="flex items-start gap-4">
            <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold">🤝</span>
            ለሕሊናችን እና ለማህበረሰባችን ታምነን እንሠራለን።
          </li>
        </ul>

        </div>
      </div>

    </div>

  </div>
</section>

      {/* SERVICES */}
      <section
       id="services"
       data-reveal
       className="py-20 bg-slate-100 reveal">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            የምንሰጣቸው አገልግሎቶች
          </h2>

          <div className="grid md:grid-cols-3 gap-8 stagger" data-reveal>

            <div className="service-card p-6 flex flex-col items-start gap-4 animate-pop">
              <img src="/uploads/services/1782200859401-photo_2026-06-23_10-36-53.jpg" alt="Freight" className="service-img" />
              <h3 className="service-title mt-2">የዕርዳታ እህልና ቁሳቁስ ማጓጓዝ</h3>
              <p className="service-desc">የዕርዳታ እህልና ቁሳቁስ ከአደጋ ስጋት አመራር ኮሚሽን ማዕከላዊ መጋዝኖች ወደ ተለያዩ የአገራችን ክፍሎች ማጓጓዝ፣</p>
            </div>

            <div className="service-card p-6 flex flex-col items-start gap-4 animate-pop">
              <img src="/uploads/services/1782200879534-photo_2026-06-23_10-47-49.jpg" alt="Relief Logistics" className="service-img" />
              <h3 className="service-title mt-2"> የንግድ ጭነቶችን ማጓጓዝ</h3>
              <p className="service-desc">የማንኛውንም የንግድ ጭነቶችን በአገር ውስጥ እና ከወደብ ወደ አገር ውስጥ ማጓጓዝ፣</p>
            </div>

            <div className="service-card p-6 flex flex-col items-start gap-4 animate-pop">
              <img src="/uploads/services/m.jpg" alt="Vehicle Maintenance" className="service-img" />
              <h3 className="service-title mt-2">የተሽከርካሪ ጥገና</h3>
              <p className="service-desc">ለከባድ፣ መካከለኛ እና ቀላል ተሸከርካሪዎች፣ የጥገና አገልግሎት መስጠት፣</p>
            </div>

          </div>
        </div>
      </section>

      {/* FLEET SHOWCASE */}
      <FleetShowcase />

      {/* LATEST NEWS */}
    <section className="bg-blue-950 text-white py-20" data-reveal>
  <div className="max-w-7xl mx-auto px-6">

    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

      <div>
        <span className="text-blue-600 font-semibold uppercase tracking-wider">
          {/* Latest News */} የቅርብ ጊዜ ዜናዎች
        </span>

        <h2 className="text-4xl font-bold mt-3">
          {/* Latest News and Events */} የቅርብ ጊዜ ዜናዎች
        </h2>

        <p className="text-gray-600 mt-4 max-w-2xl">
          Find out our latest news and events, company updates,
          operational achievements, and important announcements.
        </p>
      </div>

      <a
        href="/news"
        className="flex items-center gap-3 text-blue-600 font-semibold hover:text-blue-800 transition"
      >
        {/* View All News */} ሁሉንም ዜናዎች ለመመልከት

        <span className="text-3xl">
          →
        </span>
      </a>

    </div>

  </div>
</section>

<Certificates />



{/* CERTIFICATES */}


      {/* Branch Offices */}
<section
  className="py-24 bg-gradient-to-b from-slate-50 to-white reveal"
  data-reveal
>
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-14">

      {/* <span className="text-blue-600 font-semibold uppercase tracking-widest">
        የድርጅቱ ቅርንጫፎች
      </span> */}

      <h2 className="text-5xl text-blue-600 font-bold mt-3">
       ቅርንጫፍ ጽ/ቤት እና ጣብያዎች
      </h2>

      <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
       የድርጅቱ ዋና መ/ቤት በአዲስ አበባ አቃቂ ቃሊቲ ክፍለ ከተማ ወረዳ 07 ከሽገር ዳቦ ፋብሪካ ፊት ለፊት ከዋናው መንገድ 150 ሜትር ገባ ብሎ 27,203 ካሬ ሜትር ስፋት ያለው ይዞታ ላይ የሚገኝ ሲሆን በኮምቦልቻ ከተማ 39,004 ካሬ ሜትር እና በያቤሎ ከተማ 15,000 ካሬ ሜትር ቦታ ይዞታዎች ላይ አገልግሎት በመስጠት ላይ የሚገኝ ሆኖ በአዳማ ከተማ ቅርንጫፍ ጽ/ቤት በመክፈት ተልዕኮውን በመወጣት ላይ ይገኛል፡፡
      </p>

    </div>

    {/* =========================
        BRANCH OFFICES (2 CENTERED)
    ========================= */}
    <div className="max-w-3xl mx-auto mb-12">
      <div className="grid md:grid-cols-2 gap-8">

        {/* Branch 1 */}
        <div className="branch-card">
          <div className="branch-logo">
            <img
              src="/uploads/branchs/company1.png"
              alt="Company 1"
            />
          </div>

          <div className="branch-content">
            <span className="branch-badge">
              ቅርንጫፍ ጽ/ቤት
            </span>

            <h3 className="text-2xl font-bold mt-4">
              አዳማ
            </h3>

            <p className="text-gray-500 mt-2">
              አዳማ ቅርንጫፍ ጽ/ቤት
            </p>
          </div>
        </div>

        {/* Branch 2 */}
        <div className="branch-card">
          <div className="branch-logo">
            <img
              src="/uploads/branchs/company2.png"
              alt="Company 2"
            />
          </div>

          <div className="branch-content">
            <span className="branch-badge">
              ቅርንጫፍ ጽ/ቤት
            </span>

            <h3 className="text-2xl font-bold mt-4">
              ጅቡቲ
            </h3>

            <p className="text-gray-500 mt-2">
              ጅቡቲ ቅርንጫፍ ጽ/ቤት
            </p>
          </div>
        </div>

      </div>
    </div>

    {/* =========================
        STATIONS (4 BELOW)
    ========================= */}
    <div className="grid md:grid-cols-4 gap-8">

      {/* Kombolcha */}
      <div className="branch-card">
        <div className="branch-logo">
          <img
            src="/uploads/branchs/company2.png"
            alt=""
          />
        </div>

        <div className="branch-content">
          <span className="branch-badge">
            ጣቢያ
          </span>

          <h3 className="text-xl font-bold mt-4">
            ኮምቦልቻ
          </h3>

          <p className="text-gray-500 mt-2">
            ኮምቦልቻ ጣቢያ
          </p>
        </div>
      </div>

      {/* Dire Dawa */}
      <div className="branch-card">
        <div className="branch-logo">
          <img
            src="/uploads/branchs/company2.png"
            alt=""
          />
        </div>

        <div className="branch-content">
          <span className="branch-badge">
            ጣቢያ
          </span>

          <h3 className="text-xl font-bold mt-4">
            ድሬዳዋ
          </h3>

          <p className="text-gray-500 mt-2">
            ድሬዳዋ ጣቢያ
          </p>
        </div>
      </div>

      {/* Yabello */}
      <div className="branch-card">
        <div className="branch-logo">
          <img
            src="/uploads/branchs/company2.png"
            alt=""
          />
        </div>

        <div className="branch-content">
          <span className="branch-badge">
            ጣቢያ
          </span>

          <h3 className="text-xl font-bold mt-4">
            ያቤሎ
          </h3>

          <p className="text-gray-500 mt-2">
            ያቤሎ ጣቢያ
          </p>
        </div>
      </div>

      {/* Mille */}
      <div className="branch-card">
        <div className="branch-logo">
          <img
            src="/uploads/branchs/company2.png"
            alt=""
          />
        </div>

        <div className="branch-content">
          <span className="branch-badge">
            ጣቢያ
          </span>

          <h3 className="text-xl font-bold mt-4">
            ሚሌ
          </h3>

          <p className="text-gray-500 mt-2">
            ሚሌ ጣቢያ
          </p>
        </div>
      </div>

    </div>

  </div>
</section>



<PremiumClients />

    {/* CONTACT */}
<section
  id="contact"
  data-reveal
  className="py-20 bg-blue-700 text-white reveal"
>
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold">
        አድራሻ
      </h2>

      <p className="mt-4 text-gray-300">
        {/* We'd love to hear from you. Send us your inquiry,
        feedback, or business proposal. */}
        ከእርስዎ ጋር ለመገናኘት እንፈልጋለን። ጥያቄዎን፣ አስተያየትዎን ወይም የንግድ ዕቅድዎን ይላኩልን።
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-12">

      {/* Contact Information */}
      <div>
        <h3 className="text-2xl font-semibold mb-6">
          አድራሻ
        </h3>

        <div className="space-y-4 text-white-300">

          <p>
            📍 አዲስ አበባ, ኢትዮጲያ
          </p>

          <p>
            📞 0114390075
          </p>

          <p>
            ✉ info@eletderash.com
          </p>

          <p>
            🕒 ሰኞ - ቅዳሜ: 8:00 AM - 5:00 PM
          </p>

        </div>
      </div>

      {/* Contact Form */}
      <form className="bg-white text-black rounded-xl p-6 shadow-lg space-y-4">

        <input
          type="text"
          placeholder="ሙሉ ስም"
          className="w-full border p-3 rounded"
        />

        <input
          type="email"
          placeholder="የኢ-ሜይል አድራሻ"
          className="w-full border p-3 rounded"
        />

        <input
          type="text"
          placeholder="የመልእክቱ ርዕሰ ጉዳይ"
          className="w-full border p-3 rounded"
        />

        <textarea
          rows={5}
          placeholder="መልእክት"
          className="w-full border p-3 rounded"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded w-full"
        >
          መልእክቱን ይላኩ
        </button>

      </form>

    </div>

  </div>
</section>
    </>
  );
}