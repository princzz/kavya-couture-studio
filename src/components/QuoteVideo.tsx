import { useI18n } from "@/lib/i18n";
import Reveal from "./Reveal";
import quoteVideo from "@/assets/quote.mp4.asset.json";

const QUOTE_EN =
  "The right tailor doesn't just make clothes—they bring your vision to life. Choose wisely.";
const QUOTE_KN =
  "ಸರಿಯಾದ ದರ್ಜಿಯವರು ಕೇವಲ ಬಟ್ಟೆಗಳನ್ನು ಹೊಲಿಯುವುದಿಲ್ಲ — ನಿಮ್ಮ ಕನಸಿನ ವಿನ್ಯಾಸಕ್ಕೆ ಜೀವ ತುಂಬುತ್ತಾರೆ. ಆದ್ದರಿಂದ ಜಾಣ್ಮೆಯಿಂದ ಆಯ್ಕೆ ಮಾಡಿ.";

export default function QuoteVideo() {
  const { lang } = useI18n();
  const quote = lang === "kn" ? QUOTE_KN : QUOTE_EN;

  return (
    <section className="relative bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-5">
        <Reveal>
          <blockquote
            className={`mx-auto max-w-3xl text-center font-display text-xl italic leading-relaxed text-brown-dark sm:text-2xl md:text-3xl ${
              lang === "kn" ? "kn" : ""
            }`}
          >
            <span className="mr-1 font-display text-4xl leading-none text-gold">“</span>
            {quote}
            <span className="ml-1 font-display text-4xl leading-none text-gold">”</span>
          </blockquote>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto mt-10 overflow-hidden rounded-3xl shadow-gold ring-1 ring-gold/20">
            <video
              src={quoteVideo.url}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
