import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import banner from "@/assets/kavya-banner.png";
import Reveal from "./Reveal";

export default function PromoBanner() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div
            ref={ref}
            className="relative overflow-hidden rounded-2xl shadow-lift"
          >
            <motion.img
              src={banner}
              alt="Kavya Dresses — specialist in designer blouse and chudidhar hand work, ladies tailor in Chandra Layout Bengaluru"
              style={{ y }}
              loading="lazy"
              width={1683}
              height={882}
              className="h-full w-full scale-125 object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(78,46,30,0.72) 0%, rgba(78,46,30,0.25) 60%, transparent 100%)",
              }}
            />
            <div className="absolute inset-0 flex flex-col justify-center px-6 py-8 sm:px-12">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-soft">
                {t("promo.eyebrow")}
              </span>
              <h2 className="mt-3 max-w-md font-display text-2xl font-bold leading-tight text-cream sm:text-4xl">
                {t("promo.title")}
              </h2>
              <p className="mt-3 max-w-sm text-sm text-cream/85 sm:text-base">
                {t("promo.sub")}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
