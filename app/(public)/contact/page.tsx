"use client";

import ContactForm from "@/components/ContactForm";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ContactPage() {
  const { t } = useLanguage();

  const contactHighlights = [
    {
      icon: Phone,
      titleKey: "contact_call_title"  as const,
      value: "0114390075",
      descKey: "contact_call_desc"   as const,
    },
    {
      icon: Mail,
      titleKey: "contact_email_title" as const,
      value: "info@eletderash.com",
      descKey: "contact_email_desc"  as const,
    },
    {
      icon: MapPin,
      titleKey: "contact_visit_title" as const,
      valueKey: "contact_visit_value" as const,
      descKey: "contact_visit_desc"  as const,
    },
    {
      icon: Clock3,
      titleKey: "contact_hours_title" as const,
      valueKey: "contact_hours_value" as const,
      descKey: "contact_hours_desc"  as const,
    },
  ];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.16),_transparent_32%),linear-gradient(135deg,_#f8fbff_0%,_#eef4ff_45%,_#f9fafb_100%)] pt-40 pb-16">
      <div className="mx-auto flex min-h-[calc(100vh-7rem)] max-w-7xl flex-col justify-center px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <section className="space-y-8">
            <div className="inline-flex items-center rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur">
              <span className="mr-2 h-2.5 w-2.5 rounded-full bg-emerald-500" />
              {t("contact_badge")}
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                {t("contact_title")}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                {t("contact_sub")}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {contactHighlights.map((item) => {
                const Icon = item.icon;
                const value = "valueKey" in item ? t(item.valueKey) : item.value;
                return (
                  <div
                    key={item.titleKey}
                    className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm backdrop-blur"
                  >
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-semibold text-slate-900">{t(item.titleKey)}</p>
                    <p className="mt-1 text-sm font-medium text-slate-700">{value}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-500">{t(item.descKey)}</p>
                  </div>
                );
              })}
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white shadow-2xl shadow-slate-900/20">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-300">
                {t("contact_why_badge")}
              </p>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xl text-sm leading-7 text-slate-300">
                  {t("contact_why_body")}
                </p>
                <div className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                  {t("contact_why_badge2")}
                </div>
              </div>
            </div>
          </section>

          <ContactForm />
        </div>
      </div>
    </main>
  );
}
