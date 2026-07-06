import { useI18n } from "@/lib/i18n";
import { CONTACT, waLink } from "@/lib/site-data";
import { WhatsAppIcon } from "./icons";
import Reveal from "./Reveal";

export default function DesignPrompt() {
  const { t } = useI18n();
  return (
    <section id="craft" className="relative overflow-hidden bg-background py-12 sm:py-16">
      <div className="pointer-events-none absolute -right-24 top-0 h-48 w-48 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-48 w-48 rounded-full bg-brown/10 blur-3xl" />

      <div className="mx-auto flex max-w-3xl flex-col items-center gap-1 px-5 text-center sm:gap-2">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-brown-dark sm:text-4xl">
            {t("prompt.line1")}
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="font-display text-2xl font-bold text-gradient-gold sm:text-4xl">
            {t("prompt.line2")}
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-2 px-5 text-center">
          <a
            href={waLink(
              `Hello ${CONTACT.name}, I have a design I would like to get stitched. Please guide me.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-base font-semibold text-white shadow-gold transition-transform hover:scale-105"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {t("prompt.cta")}
          </a>
          <a
            href={`tel:+91${CONTACT.phone}`}
            className="text-base font-bold tracking-wide text-brown"
          >
            {CONTACT.phoneDisplay}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
