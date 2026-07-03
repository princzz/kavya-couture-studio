import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { CONTACT } from "@/lib/site-data";
import kavyaLogo from "@/assets/kavya-logo.png";

const links = [
  { key: "nav.home", href: "#home" },
  { key: "nav.services", href: "#services" },
  { key: "nav.gallery", href: "#gallery" },
  { key: "nav.contact", href: "#contact" },
];

export default function Navbar() {
  const { t, lang, setLang } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/90 shadow-soft backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#home" className="flex items-center gap-2">
          <img
            src={logoMark}
            alt="Kavya Dresses — ladies tailor in Bengaluru logo"
            width={512}
            height={512}
            className="h-11 w-11 object-contain"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold text-brown-dark">
              Kavya Dresses
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-gold">
              Ladies Boutique
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.key}
              href={l.href}
              className="relative text-sm font-medium text-brown-dark/85 transition-colors hover:text-gold after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:bg-gold after:transition-all hover:after:w-full"
            >
              {t(l.key)}
            </a>
          ))}

          <div className="flex items-center rounded-full border border-border bg-card/70 p-0.5 text-xs font-semibold">
            <button
              onClick={() => setLang("en")}
              className={`rounded-full px-3 py-1 transition-all ${lang === "en" ? "gradient-gold text-brown-dark" : "text-brown-dark/60"}`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("kn")}
              className={`kn rounded-full px-3 py-1 transition-all ${lang === "kn" ? "gradient-gold text-brown-dark" : "text-brown-dark/60"}`}
            >
              ಕನ
            </button>
          </div>

          <a
            href={`tel:+91${CONTACT.phone}`}
            className="inline-flex items-center gap-2 rounded-full gradient-brown px-4 py-2 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-105"
          >
            <Phone className="h-4 w-4" />
            {t("nav.book")}
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-full border border-border bg-card/70 p-2 text-brown-dark lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-cream/95 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {links.map((l) => (
                <a
                  key={l.key}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium text-brown-dark transition-colors hover:bg-secondary"
                >
                  {t(l.key)}
                </a>
              ))}
              <div className="mt-2 flex items-center gap-2 px-4">
                <span className="text-sm text-muted-foreground">Language:</span>
                <div className="flex items-center rounded-full border border-border bg-card p-0.5 text-xs font-semibold">
                  <button
                    onClick={() => setLang("en")}
                    className={`rounded-full px-3 py-1 ${lang === "en" ? "gradient-gold text-brown-dark" : "text-brown-dark/60"}`}
                  >
                    EN
                  </button>
                  <button
                    onClick={() => setLang("kn")}
                    className={`kn rounded-full px-3 py-1 ${lang === "kn" ? "gradient-gold text-brown-dark" : "text-brown-dark/60"}`}
                  >
                    ಕನ
                  </button>
                </div>
              </div>
              <a
                href={`tel:+91${CONTACT.phone}`}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full gradient-brown px-4 py-3 text-sm font-semibold text-primary-foreground"
              >
                <Phone className="h-4 w-4" />
                {t("nav.book")}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
