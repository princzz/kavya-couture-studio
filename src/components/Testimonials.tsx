import { Star, Quote } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { TESTIMONIALS } from "@/lib/site-data";
import Reveal from "./Reveal";

function Card({ t }: { t: (typeof TESTIMONIALS)[number] }) {
  return (
    <div className="mx-2 w-[300px] shrink-0 rounded-2xl border border-border bg-card p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <Quote className="h-6 w-6 text-gold/50" />
        <div className="flex gap-0.5">
          {Array.from({ length: t.rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-gold text-gold" />
          ))}
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-brown-dark/85">"{t.text}"</p>
      <div className="mt-4 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full gradient-gold text-sm font-bold text-brown-dark">
          {t.name.charAt(0)}
        </span>
        <div>
          <div className="text-sm font-semibold text-brown-dark">{t.name}</div>
          <div className="text-xs text-muted-foreground">{t.area}</div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const { t } = useI18n();
  const row1 = TESTIMONIALS;
  const row2 = [...TESTIMONIALS].reverse();

  return (
    <section className="overflow-hidden bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            {t("test.eyebrow")}
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 font-display text-3xl font-bold text-brown-dark sm:text-4xl">
            {t("test.title")}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-3 text-muted-foreground">{t("test.sub")}</p>
        </Reveal>
      </div>

      <div className="marquee-pause mt-12 space-y-4">
        <div className="flex w-max animate-marquee-left">
          {[...row1, ...row1].map((tm, i) => (
            <Card key={"a" + i} t={tm} />
          ))}
        </div>
        <div className="flex w-max animate-marquee-right">
          {[...row2, ...row2].map((tm, i) => (
            <Card key={"b" + i} t={tm} />
          ))}
        </div>
      </div>
    </section>
  );
}
