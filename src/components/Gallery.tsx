import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { GALLERY, GALLERY_CATS, CONTACT, waLink } from "@/lib/site-data";
import { WhatsAppIcon } from "./icons";
import Reveal from "./Reveal";

const catLabelKey: Record<string, string> = {
  All: "cat.all",
  Blouse: "cat.blouse",
  Bridal: "cat.bridal",
  "Long Frock": "cat.longfrock",
  Kurti: "cat.kurti",
  Alterations: "cat.alterations",
};

export default function Gallery() {
  const { t, lang } = useI18n();
  const [cat, setCat] = useState<string>("All");
  const [active, setActive] = useState<number | null>(null);

  const items = useMemo(
    () => (cat === "All" ? GALLERY : GALLERY.filter((g) => g.cat === cat)),
    [cat],
  );

  return (
    <section id="gallery" className="relative gradient-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              {t("gallery.eyebrow")}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-3xl font-bold text-brown-dark sm:text-4xl">
              {t("gallery.title")}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-3 text-muted-foreground">{t("gallery.sub")}</p>
          </Reveal>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {GALLERY_CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                cat === c
                  ? "gradient-gold text-brown-dark shadow-gold"
                  : "border border-border bg-card text-brown-dark/70 hover:border-gold/60"
              }`}
            >
              {t(catLabelKey[c] ?? "cat.all")}
            </button>
          ))}
        </div>

        <div className="mt-10 columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
          <AnimatePresence>
            {items.map((g, i) => (
              <motion.button
                layout
                key={g.titleEn + i}
                onClick={() => setActive(GALLERY.indexOf(g))}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
                className="group block w-full overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={g.src}
                    alt={g.alt}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-brown-dark/85 to-transparent p-3 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                    <span
                      className={`text-sm font-semibold text-cream ${lang === "kn" ? "kn" : ""}`}
                    >
                      {lang === "kn" ? g.titleKn : g.titleEn}
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-brown-dark/90 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button
              className="absolute right-5 top-5 rounded-full bg-cream/10 p-2 text-cream transition-colors hover:bg-cream/20"
              onClick={() => setActive(null)}
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-h-[85vh] max-w-lg overflow-hidden rounded-2xl bg-card"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={GALLERY[active].src}
                alt={GALLERY[active].alt}
                className="max-h-[70vh] w-full object-contain"
              />
              <div className="flex items-center justify-between gap-3 p-4">
                <h3
                  className={`font-display text-lg font-semibold text-brown-dark ${lang === "kn" ? "kn" : ""}`}
                >
                  {lang === "kn" ? GALLERY[active].titleKn : GALLERY[active].titleEn}
                </h3>
                <a
                  href={waLink(
                    `Hello ${CONTACT.name}, I liked this design (${GALLERY[active].titleEn}) from your gallery. Please share the stitching details.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-semibold text-white"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {t("search.enquire")}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gallery floating buttons */}
      <div className="pointer-events-none sticky bottom-6 z-30 mx-auto flex max-w-7xl justify-end gap-3 px-5">
        <a
          href={`tel:+91${CONTACT.phone}`}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full gradient-brown px-4 py-2.5 text-xs font-semibold text-primary-foreground shadow-lift"
        >
          <Phone className="h-4 w-4" />
          {t("contact.phone")}
        </a>
        <a
          href={waLink(`Hello ${CONTACT.name}, I saw your gallery and want to enquire.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-semibold text-white shadow-lift"
        >
          <WhatsAppIcon className="h-4 w-4" />
          {t("contact.whatsapp")}
        </a>
      </div>
    </section>
  );
}
