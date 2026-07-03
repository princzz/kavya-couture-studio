import { Phone, MapPin, Instagram, Facebook } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SERVICES, CONTACT, waLink } from "@/lib/site-data";
import { WhatsAppIcon } from "./icons";
import kavyaLogo from "@/assets/kavya-logo.png";

const quick = [
  { key: "nav.home", href: "#home" },
  { key: "nav.services", href: "#services" },
  { key: "nav.gallery", href: "#gallery" },
  { key: "nav.contact", href: "#contact" },
  { key: "nav.book", href: "#book" },
];

export default function Footer() {
  const { t, lang } = useI18n();
  const directions = `https://www.google.com/maps/search/?api=1&query=${CONTACT.mapsQuery}`;

  return (
    <footer className="gradient-brown pt-16 text-cream/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <img
              src={logoMark}
              alt="Kavya Dresses logo"
              width={512}
              height={512}
              loading="lazy"
              className="h-12 w-12 object-contain brightness-125"
            />
            <span className="font-display text-xl font-bold text-cream">
              Kavya Dresses
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-cream/70">
            {t("footer.about")}
          </p>
          <div className="mt-4 flex gap-3">
            <a href={waLink(`Hello ${CONTACT.name}`)} target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/10 transition-colors hover:bg-[#25D366]">
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/10 transition-colors hover:bg-gold hover:text-brown-dark">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/10 transition-colors hover:bg-gold hover:text-brown-dark">
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-cream">
            {t("footer.quick")}
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {quick.map((q) => (
              <li key={q.key}>
                <a href={q.href} className="transition-colors hover:text-gold">
                  {t(q.key)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-cream">
            {t("footer.services")}
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICES.slice(0, 7).map((s) => (
              <li key={s.key} className={lang === "kn" ? "kn" : ""}>
                {lang === "kn" ? s.kn : s.en}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-cream">
            {t("footer.reach")}
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={`tel:+91${CONTACT.phone}`} className="flex items-start gap-2 hover:text-gold">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={directions} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-gold">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{CONTACT.addressLines.join(" ")}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-cream/60 sm:flex-row">
          <span>
            © {new Date().getFullYear()} Kavya Dresses. {t("footer.rights")}
          </span>
          <span>{t("footer.made")}</span>
        </div>
      </div>
    </footer>
  );
}
