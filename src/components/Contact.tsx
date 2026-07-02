import { Phone, MapPin, Clock, Navigation } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { CONTACT, waLink } from "@/lib/site-data";
import { WhatsAppIcon } from "./icons";
import Reveal from "./Reveal";

export default function Contact() {
  const { t } = useI18n();
  const mapSrc = `https://www.google.com/maps?q=${CONTACT.mapsQuery}&output=embed`;
  const directions = `https://www.google.com/maps/search/?api=1&query=${CONTACT.mapsQuery}`;

  return (
    <section id="contact" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              {t("contact.eyebrow")}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-3xl font-bold text-brown-dark sm:text-4xl">
              {t("contact.title")}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-3 text-muted-foreground">{t("contact.sub")}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-4">
              <a
                href={`tel:+91${CONTACT.phone}`}
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl gradient-gold text-brown-dark">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {t("contact.phone")}
                  </div>
                  <div className="mt-0.5 font-semibold text-brown-dark">
                    {CONTACT.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={waLink(`Hello ${CONTACT.name}, I would like to enquire about tailoring.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {t("contact.whatsapp")}
                  </div>
                  <div className="mt-0.5 font-semibold text-brown-dark">
                    {CONTACT.phoneDisplay}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl gradient-gold text-brown-dark">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {t("contact.address")}
                  </div>
                  <address className="mt-0.5 not-italic text-sm leading-relaxed text-brown-dark">
                    {CONTACT.addressLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                  <a
                    href={directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-gold"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    {t("contact.directions")}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl gradient-gold text-brown-dark">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {t("contact.hours")}
                  </div>
                  <div className="mt-0.5 text-sm text-brown-dark">
                    {t("contact.hoursVal")}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full min-h-[360px] overflow-hidden rounded-2xl border border-border shadow-card">
              <iframe
                title="Kavya Dresses location — ladies tailor in Chandra Layout, Bengaluru"
                src={mapSrc}
                className="h-full min-h-[360px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
