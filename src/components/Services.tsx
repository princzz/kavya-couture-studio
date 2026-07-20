import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import {
  Shirt, Sparkles, Hand, Settings, Crown, Flower2, PersonStanding,
  Scissors, Layers, Ruler, Baby, Wand2, Gem, Star, Sparkle, Flower,
  Feather, PartyPopper, HeartHandshake, type LucideIcon,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SERVICES } from "@/lib/site-data";
import Reveal from "./Reveal";

const icons: Record<string, LucideIcon> = {
  Shirt, Sparkles, Hand, Settings, Crown, Flower2, PersonStanding,
  Scissors, Layers, Ruler, Baby, Wand2, Gem, Star, Sparkle, Flower,
  Feather, PartyPopper, HeartHandshake,
};

const INITIAL_COUNT = 8;

export default function Services() {
  const { t, lang } = useI18n();
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? SERVICES : SERVICES.slice(0, INITIAL_COUNT);

  return (
    <section id="services" className="gradient-cream py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5">
        {/* Editorial Header */}
        <Reveal>
          <div className="mb-12 border-b border-brown/20 pb-5">
            <span className="mb-2 block font-display text-sm italic tracking-widest text-gold">
              {t("services.eyebrow")}
            </span>
            <h2 className="font-display text-4xl leading-tight text-brown-dark sm:text-5xl">
              {t("services.title")}
            </h2>
            <p className="mt-3 text-xs uppercase tracking-[0.25em] text-brown/60">
              {t("services.sub")}
            </p>
          </div>
        </Reveal>

        {/* Services Index */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-x-10 sm:gap-y-12 lg:grid-cols-4">
          <AnimatePresence initial={false}>
            {visible.map((s, i) => {
              const Icon = icons[s.icon] ?? Sparkles;
              const num = String(i + 1).padStart(2, "0");
              return (
                <motion.div
                  key={s.key}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.4, delay: (i % 4) * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col border-l border-gold/30 pl-4 transition-colors hover:border-gold"
                >
                  <div className="mb-2 flex items-start justify-between">
                    <span className="font-display text-xs italic text-gold">{num}</span>
                    <Icon
                      className="h-4 w-4 text-gold transition-transform group-hover:scale-110"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3
                    className={`font-display text-lg font-medium leading-tight text-brown-dark ${lang === "kn" ? "kn" : ""}`}
                  >
                    {lang === "kn" ? s.kn : s.en}
                  </h3>
                  <p
                    className={`mt-1 text-[10px] uppercase tracking-wider text-brown/60 ${lang === "kn" ? "" : "kn"}`}
                  >
                    {lang === "kn" ? s.en : s.kn}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Toggle */}
        {SERVICES.length > INITIAL_COUNT && (
          <div className="mt-14 flex justify-center">
            <button
              onClick={() => setExpanded((v) => !v)}
              className="group inline-flex items-center gap-3 border border-brown/40 px-8 py-3 transition-all duration-300 hover:bg-brown-dark hover:text-cream"
            >
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-brown-dark transition-colors group-hover:text-cream">
                {expanded ? t("services.showLess") : `${t("services.viewAll")} (${SERVICES.length})`}
              </span>
              <ChevronDown
                className={`h-3 w-3 text-gold transition-transform ${expanded ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
