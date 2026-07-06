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

export default function Services() {
  const { t, lang } = useI18n();
  return (
    <section id="services" className="gradient-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              {t("services.eyebrow")}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-3xl font-bold text-brown-dark sm:text-4xl">
              {t("services.title")}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-3 text-muted-foreground">{t("services.sub")}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {SERVICES.map((s, i) => {
            const Icon = icons[s.icon] ?? Sparkles;
            return (
              <motion.div
                key={s.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-card"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl gradient-gold text-brown-dark shadow-gold transition-transform group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </span>
                <h3
                  className={`text-sm font-semibold text-brown-dark ${lang === "kn" ? "kn" : ""}`}
                >
                  {lang === "kn" ? s.kn : s.en}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
