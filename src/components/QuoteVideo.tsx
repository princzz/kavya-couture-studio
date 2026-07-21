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
    <section className="relative w-full overflow-hidden bg-brown-dark">
      <div className="relative h-[85vh] min-h-[520px] w-full">
        <video
          src={quoteVideo.url}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Readability overlays */}
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60" />

        <div className="relative z-10 flex h-full items-center justify-center px-6">
          <Reveal>
            <blockquote
              className={`mx-auto max-w-3xl text-center font-display italic leading-relaxed text-cream drop-shadow-[0_2px_20px_rgba(0,0,0,0.6)] text-2xl sm:text-3xl md:text-4xl ${
                lang === "kn" ? "kn" : ""
              }`}
            >
              <span className="mr-1 font-display text-5xl leading-none text-gold">“</span>
              {quote}
              <span className="ml-1 font-display text-5xl leading-none text-gold">”</span>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
