import { motion } from "framer-motion";
import {
  Ruler, Award, BadgeIndianRupee, Palette, Clock, Sparkles, Heart,
  type LucideIcon,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import Reveal from "./Reveal";

const items: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Ruler, title: "why.fitting", desc: "why.fittingD" },
  { icon: Award, title: "why.exp", desc: "why.expD" },
  { icon: BadgeIndianRupee, title: "why.price", desc: "why.priceD" },
  { icon: Palette, title: "why.design", desc: "why.designD" },
  { icon: Clock, title: "why.delivery", desc: "why.deliveryD" },
  { icon: Sparkles, title: "why.finish", desc: "why.finishD" },
  { icon: Heart, title: "why.satisfaction", desc: "why.satisfactionD" },
];

export default function WhyChooseUs() {
  const { t } = useI18n();
  return (
    <section className="gradient-brown py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-soft">
              {t("why.eyebrow")}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-3xl font-bold text-cream sm:text-4xl">
              {t("why.title")}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-3 text-cream/75">{t("why.sub")}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-2xl border border-cream/10 bg-cream/[0.06] p-6 backdrop-blur-sm transition-all hover:-translate-y-1.5 hover:bg-cream/[0.1]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl gradient-gold text-brown-dark shadow-gold transition-transform group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-cream">
                  {t(it.title)}
                </h3>
                <p className="mt-2 text-sm text-cream/70">{t(it.desc)}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
