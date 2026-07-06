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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
