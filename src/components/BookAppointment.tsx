import { useState } from "react";
import { CalendarHeart } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SERVICES, CONTACT, waLink } from "@/lib/site-data";
import { WhatsAppIcon } from "./icons";
import Reveal from "./Reveal";

export default function BookAppointment() {
  const { t, lang } = useI18n();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });

  const set = (k: keyof typeof form, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello ${CONTACT.name}, I would like to book an appointment.
Name: ${form.name}
Phone: ${form.phone}
Service: ${form.service}
Preferred Date: ${form.date}
Message: ${form.message}`;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-brown-dark outline-none transition-colors placeholder:text-muted-foreground focus:border-gold";

  return (
    <section id="book" className="gradient-brown py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-5">
        <div className="text-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-soft">
              {t("book.eyebrow")}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-3xl font-bold text-cream sm:text-4xl">
              {t("book.title")}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-3 text-cream/75">{t("book.sub")}</p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <form
            onSubmit={submit}
            className="mt-10 rounded-2xl bg-card p-6 shadow-lift sm:p-8"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-brown-dark">
                  {t("book.name")}
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  className={inputClass}
                  placeholder={t("book.name")}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-brown-dark">
                  {t("book.phone")}
                </label>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  className={inputClass}
                  placeholder="+91 ..."
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-brown-dark">
                  {t("book.service")}
                </label>
                <select
                  required
                  value={form.service}
                  onChange={(e) => set("service", e.target.value)}
                  className={inputClass}
                >
                  <option value="">{t("book.servicePick")}</option>
                  {SERVICES.map((s) => (
                    <option key={s.key} value={s.en}>
                      {lang === "kn" ? s.kn : s.en}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-brown-dark">
                  {t("book.date")}
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => set("date", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold text-brown-dark">
                {t("book.message")}
              </label>
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => set("message", e.target.value)}
                className={inputClass}
                placeholder={t("book.msgPlaceholder")}
              />
            </div>
            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-base font-semibold text-white shadow-gold transition-transform hover:scale-[1.02]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {t("book.submit")}
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <CalendarHeart className="h-4 w-4 text-gold" />
              {CONTACT.phoneDisplay}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
