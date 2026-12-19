export type Lang = "en" | "am";

const translations = {
  // ─── NAVBAR ────────────────────────────────────────────────────────────
  nav_home:         { en: "Home",         am: "ዋና ገፅ" },
  nav_about:        { en: "About",        am: "ስለ እኛ" },
  nav_services:     { en: "Services",     am: "አገልግሎት" },
  nav_news:         { en: "News",         am: "ዜና" },
  nav_publications: { en: "Publications", am: "ሕትመት" },
  nav_vacancies:    { en: "Vacancies",    am: "ማስታወቂያ" },
  nav_tenders:      { en: "Tenders",      am: "ጨረታ" },
  nav_contact:      { en: "Contact",      am: "አድራሻ" },
  nav_menu:         { en: "Menu",         am: "ምናሌ" },

  // ─── TOPBAR ────────────────────────────────────────────────────────────
  topbar_location: { en: "Addis Ababa, Ethiopia", am: "አዲስ አበባ, ኢትዮጵያ" },

  // ─── HOME – ABOUT SECTION ──────────────────────────────────────────────
  home_about_badge:    { en: "About ERTE", am: "ስለ ኤርቴ" },
  home_about_title1:   { en: "Elet Derash Relief", am: "ዕለት ደራሽ የዕርዳታ ትራንስፖርት" },
  home_about_title2:   { en: "Transport Organization", am: "ድርጅት" },
  home_about_body:     {
    en: "Elet Derash Relief Transport Organization has left an indelible mark in the history of logistics and humanitarian support in Ethiopia, known for its reliability and rapid response. The organization was legally established under Council of Ministers Regulation No. 21/1997 issued on Tikmt 20, 1990 E.C., pursuant to Public Enterprise Proclamation No. 25/1984. A new amendment was later made under Council of Ministers Amendment Regulation No. 85/1995 to further strengthen its mandate.",
    am: "ዕለት ደራሽ የዕርዳታ ትራንስፖርት ድርጅት በኢትዮጵያ የሎጂስቲክስና የሰብአዊ ድጋፍ ታሪክ ውስጥ የማይጠፋ ዘላቂ አሻራ ያሳረፈ፣ በአስተማማኝነቱና በፈጣን ደራሽነቱ የሚታወቅ አንጋፋ የመንግሥት የልማት ድርጅት ነው። ይህ ተቋም በሕጋዊ መንገድ የተመሠረተው በመንግስት ልማት ድርጅቶች አዋጅ ቁጥር 25/1984 መሠረት በጥቅምት 20 ቀን 1990 ዓ.ም. በወጣው የሚኒስትሮች ምክር ቤት ደንብ ቁጥር 21/1997 ነበር።",
  },
  home_about_read_more: { en: "Read More", am: "ተጨማሪ ያንብቡ" },

  // ─── HOME – MISSION/VISION/VALUES ─────────────────────────────────────
  home_mvv_title:   { en: "Vision, Mission & Values", am: "የድርጅቱ ራዕይ ፣ ተልዕኮ እና እሴቶች" },
  home_mvv_sub:     { en: "Our vision, mission, and values are the foundation for sustainable growth and excellent service.", am: "የድርጅታችን ራዕይ፣ ተልዕኮ እና እሴቶች ለዘላቂ እድገትና ለላቀ አገልግሎት መሠረት ናቸው።" },
  home_vision_title: { en: "Vision",   am: "ራዕይ" },
  home_vision_body:  { en: "To become the preferred and competitive relief and commercial freight service provider in Ethiopia by 2020.", am: "\"በ2020 በኢትዮጵያ ተመራጭና ተወዳዳሪ የዕርዳታና የንግድ ጭነት አገልግሎት ሰጪ ድርጅት ሆኖ መገኘት\"" },
  home_mission_title: { en: "Mission", am: "ተልዕኮ" },
  home_mission_body:  { en: "Provide relief transport; provide commercial and development freight services; provide vehicle maintenance; and carry out other related income-generating activities.", am: "የዕርዳታ ትራንስፖርት አገልግሎት መስጠት፤ ማንኛውንም የንግድና የልማት ጭነት አገልግሎት መስጠት፤ የተሽከርካሪ ጥገና አገልግሎት መስጠት፣ ዓላማዎቹን ከግብ ለማድረስ የሚያግዙ ሌሎች ተዛማጅ የገቢ ማስገኛ ሥራዎችን ማከናወን።" },
  home_values_title:  { en: "Values",  am: "እሴቶች" },
  home_val_1: { en: "We prioritize humanity.",             am: "ለሰብዓዊነት ቅድሚያ እንሰጣለን።" },
  home_val_2: { en: "We protect the organization's reputation.", am: "የድርጅቱን መልካም ስምና ዝናን ጠብቀን እናቆያለን።" },
  home_val_3: { en: "We deliver fast and efficient service.", am: "ፈጣንና ቀልጣፋ አገልግሎት እንሰጣለን።" },
  home_val_4: { en: "We focus on cost reduction through resource efficiency.", am: "ሀብትን በቁጠባ በመጠቀም ለወጪ ቅነሳ ልዩ ትኩረት እንሰጣለን።" },
  home_val_5: { en: "Customer satisfaction is our measure of success.", am: "የውጤታማነታችን መለኪያ የደንበኞቻችን እርካታ ነው።" },
  home_val_6: { en: "Employee health and safety is part of our work.", am: "የሠራተኞቻችንን ጤንነት ከበሽታ መከላከል የሥራችን አካል ነው።" },
  home_val_7: { en: "We act with integrity toward our conscience and community.", am: "ለሕሊናችን እና ለማህበረሰባችን ታምነን እንሠራለን።" },

  // ─── HOME – NEWS SECTION ───────────────────────────────────────────────
  home_news_badge:    { en: "Latest News", am: "የቅርብ ጊዜ ዜናዎች" },
  home_news_title:    { en: "Latest News and Events", am: "የቅርብ ጊዜ ዜናዎች" },
  home_news_body:     { en: "Find out our latest news and events, company updates, operational achievements, and important announcements.", am: "የቅርብ ጊዜ ዜናዎቻችንን፣ የድርጅት ዝማኔዎችን፣ የሥራ ስኬቶችን እና አስፈላጊ ማስታወቂያዎችን ይመልከቱ።" },
  home_news_view_all: { en: "View All News", am: "ሁሉንም ዜናዎች ለመመልከት" },

  // ─── HOME – BRANCHES ──────────────────────────────────────────────────
  home_branches_title: { en: "Branch Offices & Coordination Stations", am: "ቅርንጫፍ ጽ/ቤት እና ማስተባበሪያ ጣቢያዎች" },
  home_branches_sub:   { en: "Our headquarters is in Addis Ababa (Akaki Kality, Woreda 07, 27,203 sqm). We also have branches in Kombolcha (39,004 sqm), Yabello (15,000 sqm), and Adama.", am: "የድርጅቱ ዋና መ/ቤት በአዲስ አበባ አቃቂ ቃሊቲ ክፍለ ከተማ ወረዳ 07 ሲሆን፣ በኮምቦልቻ፣ ያቤሎ እና አዳማ ቅርንጫፍ ጽ/ቤቶችም አሉ።" },
  home_branch_badge:   { en: "Branch Office",          am: "ቅርንጫፍ ጽ/ቤት" },
  home_station_badge:  { en: "Station",                am: "ጣቢያ" },
  home_adama:          { en: "Adama",                  am: "አዳማ" },
  home_adama_sub:      { en: "Adama Branch Office",    am: "አዳማ ቅርንጫፍ ጽ/ቤት" },
  home_djibouti:       { en: "Djibouti",               am: "ጅቡቲ" },
  home_djibouti_sub:   { en: "Djibouti Branch Office", am: "ጅቡቲ ቅርንጫፍ ጽ/ቤት" },
  home_kombolcha:      { en: "Kombolcha",              am: "ኮምቦልቻ" },
  home_kombolcha_sub:  { en: "Kombolcha Coordination Station", am: "ኮምቦልቻ ማስተባበሪያ ጣቢያ" },
  home_diredawa:       { en: "Dire Dawa",              am: "ድሬዳዋ" },
  home_diredawa_sub:   { en: "Dire Dawa Coordination Station", am: "ድሬዳዋ ማስተባበሪያ ጣቢያ" },
  home_yabello:        { en: "Yabello",                am: "ያቤሎ" },
  home_yabello_sub:    { en: "Yabello Coordination Station",   am: "ያቤሎ ማስተባበሪያ ጣቢያ" },
  home_mille:          { en: "Mille",                  am: "ሚሌ" },
  home_mille_sub:      { en: "Mille Coordination Station",     am: "ሚሌ ማስተባበሪያ ጣቢያ" },

  // ─── STATS ────────────────────────────────────────────────────────────
  stats_vehicles:    { en: "Total Vehicles",           am: "የተሽከርካሪ ብዛት" },
  stats_experience:  { en: "Years of Experience",      am: "በስራው ላይ ያለን ልምድ" },
  stats_services:    { en: "Services Delivered",       am: "የተሰጡ አገልግሎቶች" },
  stats_clients:     { en: "Clients",                  am: "ደንበኞቻችን" },

  // ─── CEO MESSAGE ──────────────────────────────────────────────────────
  ceo_name:          { en: "W/ro Eden Girma",          am: "ወ/ሮ ኤደን ግርማ" },
  ceo_title:         { en: "Chief Executive Officer",  am: "ዋና ስራ አስፈጻሚ" },
  ceo_section_title: { en: "Message from the CEO",     am: "የዋና ስራ አስፈጻሚው መልዕክት" },
  ceo_read_more:     { en: "Read More",                am: "ተጨማሪ ያንብቡ" },
  ceo_read_less:     { en: "Read Less",                am: "አጭር ያሳዩ" },

  // ─── SERVICES ─────────────────────────────────────────────────────────
  services_badge:       { en: "Our Services",          am: "አገልግሎቶቻችን" },
  services_title:       { en: "Services We Provide",   am: "የምንሰጣቸው አገልግሎቶች" },
  services_sub:         { en: "Our organization provides various transport and maintenance services with high quality, speed, and reliability.", am: "ድርጅታችን በከፍተኛ ጥራት፣ በፍጥነት እና በአስተማማኝነት የተለያዩ የትራንስፖርትና የጥገና አገልግሎቶችን ይሰጣል።" },
  services_read_more:   { en: "Read More",             am: "ተጨማሪ ያንብቡ" },
  services_show_less:   { en: "Show Less",             am: "አጭር ያሳዩ" },
  svc_1_title:          { en: "Relief Food & Supplies Transport", am: "የዕርዳታ እህልና ቁሳቁስ ማጓጓዝ" },
  svc_1_desc:           { en: "We provide fast and safe transport of relief food and supplies from DRMC central warehouses to various regions of the country.", am: "የዕርዳታ እህልና ቁሳቁስ ከአደጋ ስጋት አመራር ኮሚሽን ማዕከላዊ መጋዝኖች ወደ ተለያዩ የአገራችን ክፍሎች በፍጥነት እና በደህንነት የማጓጓዝ አገልግሎት እንሰጣለን።" },
  svc_2_title:          { en: "Commercial Freight Transport", am: "የንግድ ጭነቶችን ማጓጓዝ" },
  svc_2_desc:           { en: "We reliably transport any commercial cargo domestically and from port to inland using a modern logistics system.", am: "የማንኛውንም የንግድ ጭነቶችን በአገር ውስጥ እና ከወደብ ወደ አገር ውስጥ በዘመናዊ የሎጂስቲክስ ስርዓት በመጠቀም በአስተማማኝ ሁኔታ እናጓጉዛለን።" },
  svc_3_title:          { en: "Vehicle Maintenance",   am: "የተሽከርካሪ ጥገና" },
  svc_3_desc:           { en: "We provide mechanical, electrical, and body repair services for heavy, medium, and light vehicles by qualified professionals.", am: "ለከባድ፣ ለመካከለኛ እና ለቀላል ተሸከርካሪዎች የሜካኒካል፣ የኤሌክትሪክ እና የቦዲ ጥገና አገልግሎት በብቁ ባለሙያዎች እንሰጣለን።" },

  // ─── FLEET ────────────────────────────────────────────────────────────
  fleet_title:      { en: "Heavy Freight Vehicles",   am: "የከባድ ጭነት ተሽከርካሪዎች" },
  fleet_capacity:   { en: "Load Capacity",             am: "የአንዱ የመጫን አቅም" },
  fleet_quantity:   { en: "Quantity",                  am: "ብዛት" },
  fleet_v1:         { en: "Tracer",                    am: "ትራከር" },
  fleet_v2:         { en: "Renault",                   am: "ሬኖልት" },
  fleet_v3:         { en: "Sino Truck",                am: "ሲኖ ትራክ" },

  // ─── CERTIFICATES ─────────────────────────────────────────────────────
  certs_badge:      { en: "Certificates",              am: "የምስክር ወረቀት" },
  certs_title:      { en: "Certificates & Accreditations", am: "የምስክር ወረቀት እና እውቅናዎች" },
  certs_sub:        { en: "Elet Derash maintains professional standards and complies with national and international transport, logistics, safety and quality management requirements.", am: "ዕለት ደራሽ የሙያ ደረጃዎችን ይጠብቃል እንዲሁም ከአገር አቀፍ እና ከአለም አቀፍ የትራንስፖርት፣ የሎጂስቲክስ፣ የደህንነት እና የጥራት አስተዳደር መስፈርቶች ጋር ይጣጣማል።" },
  certs_empty:      { en: "No certificates registered yet.", am: "እስካሁን የተመዘገበ የምስክር ወረቀት የለም።" },

  // ─── PREMIUM CLIENTS ──────────────────────────────────────────────────
  clients_freight_title: { en: "Key Freight Service Clients", am: "የጭነት አገልግሎት ዋና ዋና ደንበኞች" },
  clients_freight_sub:   { en: "We are trusted by public and private sector partners — logos below are representative.", am: "በሕዝብ እና በግል ዘርፍ አጋሮች የምንታመን ነን - ከታች ያሉት አርማዎች ተወካይ ናቸው።" },
  clients_maint_title:   { en: "Key Vehicle Maintenance Clients", am: "የተሽከርካሪ ጥገና አገልግሎት ዋና ዋና ደንበኞች" },
  clients_maint_sub:     { en: "We are trusted by public and private sector partners — logos below are representative.", am: "በሕዝብ እና በግል ዘርፍ አጋሮች የምንታመን ነን - ከታች ያሉት አርማዎች ተወካይ ናቸው።" },

  // ─── CONTACT PAGE ─────────────────────────────────────────────────────
  contact_badge:         { en: "Trusted transport partner", am: "የታመነ የትራንስፖርት አጋር" },
  contact_title:         { en: "Contact us for fast, reliable transport support.", am: "ለፈጣን እና አስተማማኝ የትራንስፖርት ድጋፍ ያግኙን።" },
  contact_sub:           { en: "From fleet questions to custom transport arrangements, our team is ready to help you move forward with confidence.", am: "ስለ ፍሎቱ ጥያቄዎች ይሁን ስለ ልዩ የትራንስፖርት ዝግጅቶች፣ ቡድናችን ወደፊት ለመሄድ ዝግጁ ነው።" },
  contact_call_title:    { en: "Call us",          am: "ይደውሉልን" },
  contact_call_desc:     { en: "Speak with our team for urgent bookings or fleet inquiries.", am: "ለአስቸኳይ ቦታ ማስያዝ ወይም ለፍሎት ጥያቄዎች ቡድናችን ጋር ይነጋገሩ።" },
  contact_email_title:   { en: "Email us",         am: "ኢሜይል ይላኩልን" },
  contact_email_desc:    { en: "Send a detailed request and we will get back to you quickly.", am: "ዝርዝር ጥያቄ ይላኩ እና በፍጥነት እንመልሳለን።" },
  contact_visit_title:   { en: "Visit us",         am: "ጽ/ቤታችን ይጎብኙ" },
  contact_visit_value:   { en: "Addis Ababa, Ethiopia", am: "አዲስ አበባ, ኢትዮጵያ" },
  contact_visit_desc:    { en: "Our office is ready to assist you with personalized support.", am: "ጽ/ቤታችን በግል ድጋፍ ለማድረግ ዝግጁ ነው።" },
  contact_hours_title:   { en: "Working hours",    am: "የሥራ ሰዓቶች" },
  contact_hours_value:   { en: "Mon–Sat · 8:00 AM – 6:00 PM", am: "ሰኞ–ቅዳሜ · 8:00 - 6:00" },
  contact_hours_desc:    { en: "Flexible support for business and transport planning.", am: "ለንግድ እና ለትራንስፖርት እቅድ ተለዋዋጭ ድጋፍ።" },
  contact_why_badge:     { en: "Why clients choose us", am: "ደንበኞች ለምን ይመርጡናል" },
  contact_why_body:      { en: "We combine professional support, on-time service, and a strong fleet network to make every trip smooth.", am: "ሙያዊ ድጋፍ፣ ወቅቱን የጠበቀ አገልግሎት እና ጠንካራ የፍሎት አውታር በማጣመር እያንዳንዱ ጉዞ ቀላል እናደርጋለን።" },
  contact_why_badge2:    { en: "Available 24/7 for support", am: "ለድጋፍ 24/7 ዝግጁ ነን" },

  // ─── CONTACT FORM ─────────────────────────────────────────────────────
  form_get_in_touch:  { en: "Get in touch",         am: "ያግኙን" },
  form_title:         { en: "Tell us what you need", am: "ምን እንደሚፈልጉ ይንገሩን" },
  form_sub:           { en: "We usually reply within one business day with the right support and next steps.", am: "ብዙ ጊዜ በአንድ የሥራ ቀን ውስጥ ተገቢውን ድጋፍ ሰጥተን እንመልሳለን።" },
  form_fullname:      { en: "Full name",             am: "ሙሉ ስም" },
  form_name_ph:       { en: "Your name",             am: "ስምዎ" },
  form_email:         { en: "Email address",         am: "የኢሜይል አድራሻ" },
  form_email_ph:      { en: "you@example.com",       am: "you@example.com" },
  form_phone:         { en: "Phone number",          am: "ስልክ ቁጥር" },
  form_phone_ph:      { en: "+251 9xx xxx xxx",      am: "+251 9xx xxx xxx" },
  form_company:       { en: "Company / organization", am: "ድርጅት / ተቋም" },
  form_company_ph:    { en: "Optional",              am: "አማራጭ" },
  form_message:       { en: "How can we help?",      am: "እንዴት ልንረዳዎ እንችላለን?" },
  form_message_ph:    { en: "Share your request, timeline, or transport details...", am: "ጥያቄዎን፣ የጊዜ ሰሌዳዎን ወይም የትራንስፖርት ዝርዝሮችን ያጋሩ..." },
  form_send:          { en: "Send Message",          am: "መልዕክት ይላኩ" },
  form_sending:       { en: "Sending...",            am: "በመላክ ላይ..." },
  form_privacy:       { en: "Your details are kept private and used only to respond to your inquiry.", am: "ዝርዝሮችዎ ሚስጥራዊ ሆነው ይጠበቃሉ እናም ለጥያቄዎ ምላሽ ለመስጠት ብቻ ይጥቅሙበታሉ።" },
  form_success_title: { en: "Thank you! We will be in touch soon.", am: "አመሰግናለሁ! በቅርቡ እናነጋግርዎታለን።" },
  form_success_sub:   { en: "Your message has been received and our team is preparing a response for you.", am: "መልዕክትዎ ደርሶናል፣ ቡድናችን ምላሽ እያዘጋጀ ነው።" },
  form_error_generic: { en: "Something went wrong. Please try again.", am: "ችግር ተፈጥሯል። እባክዎ እንደገና ይሞክሩ።" },
  form_error_network: { en: "Network error. Please check your connection and try again.", am: "የኔትወርክ ስህተት። ግንኙነትዎን ያረጋግጡ እና እንደገና ይሞክሩ።" },

  // ─── NEWS PAGE ────────────────────────────────────────────────────────
  news_title:        { en: "Latest News", am: "የቅርብ ጊዜ ዜናዎች" },
  news_empty:        { en: "No news available.", am: "ምንም ዜና የለም።" },
  news_read_more:    { en: "Read More →",  am: "ተጨማሪ ያንብቡ →" },

  // ─── PUBLICATIONS PAGE ────────────────────────────────────────────────
  pubs_title:        { en: "Publications", am: "ሕትመቶች" },
  pubs_sub:          { en: "Download official publications, reports, brochures and enterprise documents.", am: "ሕጋዊ ሕትመቶችን፣ ሪፖርቶችን፣ ብሮሹሮችን እና የድርጅት ሰነዶችን ያውርዱ።" },
  pubs_empty_title:  { en: "No Publications", am: "ምንም ሕትመት የለም" },
  pubs_empty_sub:    { en: "Publications will appear here.", am: "ሕትመቶች እዚህ ይታያሉ።" },
  pubs_published:    { en: "Published:",   am: "የታተመ:" },
  pubs_view:         { en: "View",         am: "ይመልከቱ" },
  pubs_download:     { en: "Download",     am: "ያውርዱ" },

  // ─── TENDERS PAGE ─────────────────────────────────────────────────────
  tenders_title:     { en: "Tender Announcements", am: "የጨረታ ማስታወቂያ" },
  tender_no:         { en: "Tender No:",   am: "የጨረታ ቁጥር:" },
  tender_view:       { en: "View Tender →", am: "ጨረታውን ይመልከቱ →" },
  tender_back:       { en: "← Back to Tenders", am: "← ወደ ጨረታዎች ተመለሱ" },
  tender_number:     { en: "Tender Number:", am: "የጨረታ ቁጥር:" },
  tender_desc:       { en: "Description",  am: "ገለፃ" },
  tender_open:       { en: "Opening Date", am: "የሚከፈተበት ቀን" },
  tender_close:      { en: "Closing Date", am: "የሚዘጋበት ቀን" },
  tender_eligibility:{ en: "Eligibility Criteria", am: "የብቃት መስፈርቶች" },
  tender_contact:    { en: "Contact Information",  am: "የአድራሻ መረጃ" },
  tender_download:   { en: "Download Tender Document", am: "የጨረታ ሰነድ ያውርዱ" },
  tender_print:      { en: "Print Tender", am: "ጨረታ ያትሙ" },

  // ─── VACANCIES PAGE ───────────────────────────────────────────────────
  vacancies_title:    { en: "Current Vacancies",     am: "የአሁኑ ክፍት ቦታዎች" },
  vacancies_sub:      { en: "Explore career opportunities at Elet Derash Transport.", am: "በዕለት ደራሽ ትራንስፖርት የሥራ ዕድሎችን ይፈልጉ።" },
  vacancies_empty:    { en: "No vacancies posted yet.", am: "ምንም ክፍት ቦታ አልተለጠፈም።" },
  vacancy_view:       { en: "View Vacancy",          am: "ክፍት ቦታ ይመልከቱ" },
  vacancy_deadline:   { en: "Deadline:",             am: "የማመልከቻ ቀን:" },
  vacancy_doc:        { en: "Document Available",    am: "ሰነድ አለ" },
  vacancy_back:       { en: "← Back to Vacancies",  am: "← ወደ ክፍት ቦታዎች ተመለሱ" },
  vacancy_posted:     { en: "Posted:",               am: "የተለጠፈ:" },
  vacancy_location:   { en: "Location",              am: "አካባቢ" },
  vacancy_job_desc:   { en: "Job Description",       am: "የሥራ መግለጫ" },
  vacancy_deadline2:  { en: "Application Deadline",  am: "የማመልከቻ የመጨረሻ ቀን" },
  vacancy_doc_label:  { en: "Job Document",          am: "የሥራ ሰነድ" },
  vacancy_download:   { en: "Download Document",     am: "ሰነድ ያውርዱ" },
  vacancy_apply:      { en: "Apply Now",             am: "አሁን ያመልክቱ" },

  // ─── ABOUT PAGE ───────────────────────────────────────────────────────
  about_title: { en: "Elet Derash Relief Transport Organization", am: "ዕለት ደራሽ የእርዳታ ትራንስፖርት ድርጅት" },

  // ─── FOOTER ───────────────────────────────────────────────────────────
  footer_newsletter_title: { en: "Stay updated with Elet Derash", am: "የዕለት ደራሽ ዝማኔዎችን ያግኙ" },
  footer_newsletter_sub:   { en: "Subscribe for latest transport updates and news.", am: "ለቅርብ ጊዜ የትራንስፖርት ዝማኔዎች እና ዜናዎች ይመዝገቡ።" },
  footer_email_ph:         { en: "Enter your email", am: "ኢሜይልዎን ያስገቡ" },
  footer_subscribe:        { en: "Subscribe",        am: "ይመዝገቡ" },
  footer_services:         { en: "Services",         am: "አገልግሎቶች" },
  footer_relief:           { en: "Relief Logistics", am: "የዕርዳታ ሎጂስቲክስ" },
  footer_freight:          { en: "Freight Transport", am: "የጭነት ትራንስፖርት" },
  footer_maintenance:      { en: "Maintenance",      am: "ጥገና" },
  footer_company:          { en: "Company",          am: "ድርጅት" },
  footer_about:            { en: "About Us",         am: "ስለ እኛ" },
  footer_news:             { en: "News",             am: "ዜና" },
  footer_vacancies:        { en: "Vacancies",        am: "ክፍት ቦታዎች" },
  footer_contact:          { en: "Contact",          am: "አድራሻ" },
  footer_contact_title:    { en: "Contact",          am: "አድራሻ" },
  footer_address:          { en: "Addis Ababa, Ethiopia", am: "አዲስ አበባ, ኢትዮጵያ" },
  footer_rights:           { en: "All rights reserved.", am: "መብቱ በህግ የተጠበቀ ነው።" },
  footer_privacy:          { en: "Privacy Policy",   am: "የግልነት መመሪያ" },
  footer_terms:            { en: "Terms of Service", am: "የአገልግሎት ውሎች" },
  footer_brand_desc:       { en: "Professional transport and logistics services across Ethiopia, delivering safe, fast, and reliable solutions.", am: "በኢትዮጵያ ሙያዊ የትራንስፖርት እና ሎጂስቲክስ አገልግሎቶች - ደህንነቱ የተጠበቀ፣ ፈጣን እና አስተማማኝ መፍትሄዎችን እናቀርባለን።" },
} as const;

export type TranslationKey = keyof typeof translations;

export function t(key: TranslationKey, lang: Lang): string {
  return translations[key][lang];
}

export const defaultTranslations = translations;
