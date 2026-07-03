import { motion } from "framer-motion";
import { Globe, Check } from "lucide-react";
import { useI18n, type Lang } from "@/lib/i18n";
import kavyaLogo from "@/assets/kavya-logo.png";

export default function LanguageSelect() {
  const { t, choose } = useI18n();

  const options: { lang: Lang; label: string; sub: string }[] = [
    { lang: "en", label: "English", sub: t("lang.enSub") },
    { lang: "kn", label: "ಕನ್ನಡ", sub: t("lang.knSub") },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-center justify-center gradient-cream px-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.5 }}
    >
      <div className="w-full max-w-lg text-center">
        <motion.img
          src={logoMark}
          alt="Kavya Dresses logo"
          width={512}
          height={512}
          className="mx-auto mb-6 h-24 w-24 object-contain"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        />
        <motion.div
          className="mb-2 flex items-center justify-center gap-2 text-gold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Globe className="h-5 w-5" />
          <span className="text-sm font-medium uppercase tracking-[0.3em]">
            Language
          </span>
        </motion.div>
        <motion.h2
          className="mb-2 font-display text-3xl font-bold text-brown-dark sm:text-4xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
        >
          {t("lang.title")}
        </motion.h2>
        <p className="mb-8 text-sm text-muted-foreground">{t("lang.subtitle")}</p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {options.map((o, i) => (
            <motion.button
              key={o.lang}
              onClick={() => choose(o.lang)}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 text-left shadow-soft transition-all hover:-translate-y-1 hover:border-gold hover:shadow-gold"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + i * 0.1, duration: 0.5 }}
            >
              <div className="absolute inset-x-0 top-0 h-1 gradient-gold opacity-0 transition-opacity group-hover:opacity-100" />
              <div
                className={`text-2xl font-bold text-brown-dark ${o.lang === "kn" ? "kn" : "font-display"}`}
              >
                {o.label}
              </div>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{o.sub}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full gradient-gold text-brown-dark opacity-0 transition-opacity group-hover:opacity-100">
                  <Check className="h-4 w-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
