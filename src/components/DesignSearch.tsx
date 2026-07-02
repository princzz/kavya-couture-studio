import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { DESIGNS, CONTACT, waLink } from "@/lib/site-data";
import { WhatsAppIcon } from "./icons";
import Reveal from "./Reveal";

export default function DesignSearch() {
  const { t, lang } = useI18n();
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return DESIGNS;
    return DESIGNS.filter(
      (d) =>
        d.titleEn.toLowerCase().includes(query) ||
        d.titleKn.includes(q.trim()) ||
        d.tags.some((tag) => tag.includes(query)),
    );
  }, [q]);

  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              {t("search.eyebrow")}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-3xl font-bold text-brown-dark sm:text-4xl">
              {t("search.title")}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-3 text-muted-foreground">{t("search.sub")}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mx-auto mt-6 flex max-w-xl items-center gap-2 rounded-full border border-border bg-card px-5 py-3 shadow-soft focus-within:border-gold">
              <Search className="h-5 w-5 shrink-0 text-gold" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t("search.placeholder")}
                className="w-full bg-transparent text-sm text-brown-dark outline-none placeholder:text-muted-foreground"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {results.map((d, i) => (
              <motion.div
                layout
                key={d.titleEn + i}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, delay: (i % 4) * 0.04 }}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-card"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={d.src}
                    alt={d.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <h3
                    className={`truncate text-sm font-semibold text-brown-dark ${lang === "kn" ? "kn" : ""}`}
                  >
                    {lang === "kn" ? d.titleKn : d.titleEn}
                  </h3>
                  <a
                    href={waLink(
                      `Hello ${CONTACT.name}, I would like this design (${d.titleEn}). Please let me know the stitching cost. I will attach the image here.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-3 py-2 text-xs font-semibold text-white transition-transform hover:scale-[1.03]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    {t("search.enquire")}
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {results.length === 0 && (
          <p className="mt-10 text-center text-sm text-muted-foreground">
            {t("search.empty")}
          </p>
        )}
      </div>
    </section>
  );
}
