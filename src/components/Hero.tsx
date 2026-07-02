import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, ChevronDown, CalendarHeart } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { HERO_SLIDES, CONTACT, waLink } from "@/lib/site-data";
import { WhatsAppIcon } from "./icons";

export default function Hero() {
  const { t } = useI18n();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIdx((i) => (i + 1) % HERO_SLIDES.length),
      2000,
    );
    return () => clearInterval(id);
  }, []);

  const slide = HERO_SLIDES[idx];

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden gradient-brown pt-16"
    >
      {/* Rotating background image */}
      <AnimatePresence mode="popLayout">
        <motion.img
          key={idx}
          src={slide.src}
          alt={slide.alt}
          fetchPriority={idx === 0 ? "high" : "auto"}
          width={1131}
          height={1414}
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 0.55, scale: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
      </AnimatePresence>

      {/* Overlay gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(30,18,10,0.55) 0%, rgba(30,18,10,0.35) 40%, rgba(30,18,10,0.9) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center">
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block rounded-full border border-gold/40 bg-black/20 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold-soft backdrop-blur-sm"
        >
          {t("hero.tag")}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-5 font-display text-4xl font-bold leading-tight text-cream sm:text-5xl md:text-6xl"
        >
          {t("hero.title1")}
          <span className="mt-2 block text-2xl font-medium text-gold-soft sm:text-3xl md:text-4xl">
            {t("hero.title2")}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-4 max-w-xl text-base text-cream/80 sm:text-lg"
        >
          {t("hero.sub")}
        </motion.p>

        {/* Category label */}
        <div className="mt-5 h-7">
          <AnimatePresence mode="wait">
            <motion.span
              key={slide.catKey + idx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-gold"
            >
              <span className="h-px w-6 bg-gold/60" />
              {t(slide.catKey)}
              <span className="h-px w-6 bg-gold/60" />
            </motion.span>
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-full gradient-gold px-6 py-3 text-sm font-semibold text-brown-dark shadow-gold transition-transform hover:scale-105"
          >
            <CalendarHeart className="h-5 w-5" />
            {t("hero.book")}
          </a>
          <a
            href={waLink(
              `Hello ${CONTACT.name}, I would like to enquire about ladies tailoring / stitching.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-soft transition-transform hover:scale-105"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {t("hero.whatsapp")}
          </a>
          <a
            href={`tel:+91${CONTACT.phone}`}
            className="inline-flex items-center gap-2 rounded-full border border-cream/40 bg-black/20 px-6 py-3 text-sm font-semibold text-cream backdrop-blur-sm transition-transform hover:scale-105"
          >
            <Phone className="h-5 w-5" />
            {t("hero.call")}
          </a>
        </motion.div>

        {/* dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${i === idx ? "w-6 bg-gold" : "w-1.5 bg-cream/40"}`}
            />
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#craft"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-cream/70"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">
          {t("hero.scroll")}
        </span>
        <ChevronDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
