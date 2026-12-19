"use client";

import { ArrowRight, Send } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ContactForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const subject = form.company ? `Inquiry from ${form.company}` : "General Inquiry";
    const fullMessage = [
      form.message,
      form.phone   ? `Phone: ${form.phone}`     : null,
      form.company ? `Company: ${form.company}` : null,
    ].filter(Boolean).join("\n\n");

    try {
      const res = await fetch("/api/contact-messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: form.name, email: form.email, subject, message: fullMessage }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data?.error ?? t("form_error_generic"));
        return;
      }
      setSubmitted(true);
    } catch {
      setError(t("form_error_network"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full rounded-[32px] border border-slate-200 bg-white/95 p-6 shadow-[0_24px_80px_-24px_rgba(15,23,42,0.45)] backdrop-blur sm:p-8">
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">{t("form_get_in_touch")}</p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">{t("form_title")}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{t("form_sub")}</p>
      </div>

      {submitted ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-700 shadow-sm">
          <p className="text-lg font-semibold">{t("form_success_title")}</p>
          <p className="mt-2 text-sm leading-6 text-emerald-700/80">{t("form_success_sub")}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">{t("form_fullname")}</label>
              <input id="name" name="name" type="text" required value={form.name} onChange={handleChange}
                className="block w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                placeholder={t("form_name_ph")} />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">{t("form_email")}</label>
              <input id="email" name="email" type="email" required value={form.email} onChange={handleChange}
                className="block w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                placeholder={t("form_email_ph")} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-700">{t("form_phone")}</label>
              <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange}
                className="block w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                placeholder={t("form_phone_ph")} />
            </div>
            <div>
              <label htmlFor="company" className="mb-2 block text-sm font-medium text-slate-700">{t("form_company")}</label>
              <input id="company" name="company" type="text" value={form.company} onChange={handleChange}
                className="block w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                placeholder={t("form_company_ph")} />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700">{t("form_message")}</label>
            <textarea id="message" name="message" rows={5} required value={form.message} onChange={handleChange}
              className="block w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
              placeholder={t("form_message_ph")} />
          </div>

          <button type="submit" disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed">
            <Send className="h-4 w-4" />
            {loading ? t("form_sending") : t("form_send")}
            <ArrowRight className="h-4 w-4" />
          </button>

          <p className="text-xs leading-5 text-slate-500">{t("form_privacy")}</p>
        </form>
      )}
    </div>
  );
}
