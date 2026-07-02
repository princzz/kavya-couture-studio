import { useI18n } from "@/lib/i18n";
import { CONTACT, waLink } from "@/lib/site-data";
import { WhatsAppIcon } from "./icons";
import Reveal from "./Reveal";

export default function DesignPrompt() {
  const { t } = useI18n();
  return (
    <section id="craft" className="relative overflow-hidden bg-background py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-64 w-64 rounded-full bg-brown/10 blur-3xl" />
      <div className="mx-auto max-w-4xl px-5 text-center">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            {t("services.eyebrow")}
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-brown-dark sm:text-5xl">
            {t("prompt.line1")}
            <span className="mt-1 block text-gradient-gold">{t("prompt.line2")}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
            {t("prompt.sub")}
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-col items-center gap-3">
            <a
              href={waLink(
                `Hello ${CONTACT.name}, I have a design I would like to get stitched. Please guide me.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-base font-semibold text-white shadow-gold transition-transform hover:scale-105"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {t("prompt.cta")}
            </a>
            <a
              href={`tel:+91${CONTACT.phone}`}
              className="text-lg font-bold tracking-wide text-brown"
            >
              {CONTACT.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
